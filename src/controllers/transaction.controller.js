import transactionModel from "../models/transaction.model.js";
import ledgerModel from "../models/ledger.model.js";
import emailService from "../services/email.service.js";
import accountModel from "../models/account.model.js";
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

async function createTransaction(req, res) {
  /**
   * 1. Validate request
   */
  const { fromAccount, toAccount, amount, idempotencykey } = req.body;
  if (!fromAccount || !toAccount || !amount || !idempotencykey) {
    return res.status(400).json({
      message: "FromAccount , toAccount, amount, & idempotencykey",
    });
  }
  const fromUserAccount = await accountModel.findOne({
    _id: fromAccount,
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
    idempotencykey: idempotencykey,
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
    if (isTransactionAlreadyExists.staus === "FAILED") {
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
  if (fromAccount.status !== "ACTIVE" || toUserAccount.status !== "ACTIVE") {
    return res.status(400).json({
      message:
        "Both fromAccount and toAccount must be ACTIVE to process Transaction",
    });
  }

  /**
   * 4.Derive Sender Balance from ledger
   
   */
  const balance = await fromUserAccount.getBalance();
}
