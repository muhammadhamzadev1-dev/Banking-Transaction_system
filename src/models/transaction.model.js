// import mongoose from "mongoose";

// const transactionSchema = new mongoose.Schema(
//   {
//     fromAccount: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "account",
//       required: [true, "Transaction must be associated with a from account"],
//     },
//     toAccount: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "account",
//       required: [true, "Transaction must be associated with a to account"],
//     },
//     status: {
//       type: String,
//       enum: {
//         values: ["PENDING", "COMPLETED", "FAILED", "REVERSED"],
//         message: "Invalid Transaction status",
//       },
//       default: "PENDING",
//     },
//     amount: {
//       type: Number,
//       required: [true, "Amount is required for creating a transaction"],
//       min: [0.01, "Transaction amount must be greater then zero"],
//     },
//     idempotencyKey: {
//       type: String,
//       required: [
//         true,
//         "idempotency key is required for creating a transaction",
//       ],
//       trim: true,
//       index: true,
//       unique: true,
//     },
//   },
//   { timestamps: true },
// );

// const transactionModel = mongoose.model("transaction", transactionSchema);

// export default transactionModel;

import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    fromAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "Transaction must be associated with a from account"],
    },

    toAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "Transaction must be associated with a to account"],
    },

    status: {
      type: String,
      enum: {
        values: ["PENDING", "COMPLETED", "FAILED", "REVERSED"],
        message: "Invalid Transaction status",
      },
      default: "PENDING",
    },

    amount: {
      type: Number,
      required: [true, "Amount is required for creating a transaction"],
      min: [0.01, "Transaction amount must be greater than zero"],
    },

    idempotencyKey: {
      type: String,
      required: [
        true,
        "Idempotency key is required for creating a transaction",
      ],
      trim: true,
      index: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  },
);

const transactionModel = mongoose.model("transaction", transactionSchema);

export default transactionModel;
