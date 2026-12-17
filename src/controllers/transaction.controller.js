import transactionModel from "../models/transaction.model.js";
import ledgerModel from "../models/ledger.model.js";
import emailService from "../services/email.service.js";
import accountModel from "../models/account.model.js";
import mongoose from "mongoose";
/**
CREATE A NEW TRANSECTION
THE 10-STEP TRANSFER FLOW
1.Validate request
2.Validate Idempotency
3.Check Account Status
4.Derive Sender Balance from ledger
5.Create Transaction [PENDING]
6.Create DEBIT ledger Entry
7.Create CREDIT ledger Entry
8.Mark transaction COMPLETED
9.Commit MongoDB session
10.send Email Notification
*/

async function createTransactionController(req, res) {
  /**
   * 1. Validate request
   */
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;
  const transactionAmount = Number(amount);

  if (
    !fromAccount ||
    !toAccount ||
    !idempotencyKey ||
    !Number.isFinite(transactionAmount) ||
    transactionAmount <= 0
  ) {
    return res.status(400).json({
      message:
        "Valid accounts, positive amount and idempotencyKey are required",
    });
  }
  // const transactionAmount = Number(amount);
  // if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
  //   return res.status(400).json({
  //     message: "FromAccount , toAccount, amount, & idempotencyKey",
  //   });
  // }
  const fromUserAccount = await accountModel.findOne({
    _id: fromAccount,
    user: req.user._id,
  });

  const toUserAccount = await accountModel.findOne({
    _id: toAccount,
  });

  if (!fromUserAccount || !toUserAccount) {
    return res.status(400).json({
      message: "Invalid fromAccount or toAccount",
    });
  }

  /**
   * 2. Validate Idempotency
   */
  const isTransactionAlreadyExists = await transactionModel.findOne({
    idempotencyKey: idempotencyKey.trim(),
  });

  if (isTransactionAlreadyExists) {
    if (isTransactionAlreadyExists.status === "COMPLETED") {
      return res.status(200).json({
        message: "Transection already processed",
        transaction: isTransactionAlreadyExists,
      });
    }
    if (isTransactionAlreadyExists.status === "PENDING") {
      return res.status(200).json({
        message: "Transaction is still PENDING",
      });
    }
    if (isTransactionAlreadyExists.status === "FAILED") {
      return res.status(500).json({
        message: "Transaction is still failed , please retry",
      });
    }
    if (isTransactionAlreadyExists.status === "REVERSED") {
      return res.status(500).json({
        message: "Transaction is Reversed .. ",
      });
    }
  }
  /**
   * 3. Check Account Status
   *
   */
  // if (fromAccount.status !== "ACTIVE" || toUserAccount.status !== "ACTIVE") {
  //   return res.status(400).json({
  //     message:
  //       "Both fromAccount and toAccount must be ACTIVE to process Transaction",
  //   });
  // }
  if (
    fromUserAccount.status !== "ACTIVE" ||
    toUserAccount.status !== "ACTIVE"
  ) {
    return res.status(400).json({
      message: "Both accounts must be ACTIVE",
    });
  }

  /**
   * 4.Derive Sender Balance from ledger

   */
  // const balance = await fromUserAccount.getBalance();
  // if (balance < amount) {
  //   return res.status(400).json({
  //     message: `Insufficient balance. Currenct is ${balance}. Requested amount ${amount}`,
  //   });
  // }

  const balance = await fromUserAccount.getBalance();

  if (balance < transactionAmount) {
    return res.status(400).json({
      message: "Insufficient balance",
    });
  }
  try {
    /**
     * 5.Create Transaction [PENDING]
     */
    const session = await mongoose.startSession();
    session.startTransaction();

    // const transaction = await transactionModel.create(
    //   {
    //     fromAccount,
    //     toAccount,
    //     amount,
    //     idempotencyKey,
    //     status: "PENDING",
    //   },
    //   { session },
    // );
    // for testing only
    const transaction = new transactionModel.create(
      {
        fromAccount,
        toAccount,
        amount,
        idempotencyKey,
        status: "PENDING",
      },
      { session },
    );

    const debitLegderEntry = await ledgerModel.create(
      [
        {
          account: fromAccount._id,
          amount: amount,
          transaction: transaction._id,
          type: "DEBIT",
        },
      ],
      { session },
    );
    const creditLedgerEntry = await ledgerModel.create(
      [
        {
          account: toAccount._id,
          amount: amount,
          transaction: transaction._id,
          type: "CREDIT",
        },
      ],
      { session },
    );

    transaction.status = "COMPLETED";
    await transaction.save({ session });

    await session.commitTransaction();
    session.endSession();
  } catch (error) {
    return res.status(400).json({
      message:
        "Transaction is pending due to some issue Please retry after some time",
    });
  }
  /**
   * 10.send Email Notification
   */
  await emailService.sendTransactionEmail(
    req.user.email,
    req.user.name,
    req.user.amount,
  );
  return res.status(201).json({
    message: "Transaction completed successfully",
    transaction: transaction,
  });
}

export async function createInitialFundsTransaction(req, res) {
  const { toAccount, amount, idempotencyKey } = req.body;

  if (!toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "toAccount , amount and idempotencyKey are required",
    });
  }

  const toUserAccount = await accountModel.findOne({
    _id: toAccount,
  });
  if (!toUserAccount) {
    return res.status(400).json({
      message: "Invalid toAccount",
    });
  }

  const fromUserAccount = await accountModel.findOne({
    // systemUser: true,
    user: req.user._id,
  });

  if (!fromUserAccount) {
    return res.status(400).json({
      message: "System user account not found",
    });
  }

  // init Transaction

  const session = await mongoose.startSession();
  session.startTransaction();

  // const [transaction] = new transactionModel.create({
  //   fromAccount: fromUserAccount._id,
  //   toAccount,
  //   amount,
  //   idempotencyKey,
  //   status: "PENDING",
  // });
  const transaction = (
    await transactionModel.create(
      [
        {
          fromAccount: fromUserAccount._id,
          toAccount,
          amount,
          idempotencyKey,
          status: "PENDING",
        },
      ],
      { session },
    )
  )[0];

  const debitLegderEntry = await ledgerModel.create(
    [
      {
        account: fromUserAccount._id,
        amount: amount,
        transaction: transaction._id,
        type: "DEBIT",
      },
    ],
    { session },
  );
  await (() => {
    return new Promise((resolve) => setTimeout(resolve, 100 * 1000));
  });
  const creditLedgerEntry = await ledgerModel.create(
    [
      {
        account: toAccount,
        amount: amount,
        transaction: transaction._id,
        type: "CREDIT",
      },
    ],
    { session },
  );

  // ((transaction.status = "COMPLETED"), await transaction.save({ session }));
  // transaction.status = "COMPLETED";
  // await transaction.save({ session });
  await transactionModel.updateOneAnd(
    { _id: transaction._id },
    { status: "COMPLETED" },
    { session },
  );

  await session.commitTransaction();
  session.endSession();

  return res.status(201).json({
    message: "Initial funds transaction completed successfully",
    transaction: transaction,
  });
}
export default createTransactionController;
