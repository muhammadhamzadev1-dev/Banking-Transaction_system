// // import accountModel from "../models/account.model.js";
// // import mongoose from "mongoose";

// // // POST /api/accounts
// // async function createAccountController(req, res) {
// //   try {
// //     const account = await accountModel.create({
// //       _id: accountId,
// //       user: req.user._id,
// //     });

// //     return res.status(201).json({
// //       message: "Account created successfully",
// //       account,
// //     });
// //   } catch (error) {
// //     console.error("Create account error:", error);

// //     return res.status(500).json({
// //       message: error.message || "Unable to create account",
// //     });
// //   }
// // }

// // // GET /api/accounts
// // export async function getUserAccountController(req, res) {
// //   try {
// //     const account = await accountModel.find({
// //       user: req.user._id,
// //     });

// //     return res.status(200).json({
// //       count: account.length,
// //       account,
// //     });
// //   } catch (error) {
// //     console.error("Get accounts error:", error);

// //     return res.status(500).json({
// //       message: error.message || "Unable to retrieve accounts",
// //     });
// //   }
// // }

// // // GET /api/accounts/balance/:accountId
// // export async function getAccountBalanceController(req, res) {
// //   try {
// //     const { accountId } = req.params;

// //     if (!mongoose.Types.ObjectId.isValid(accountId)) {
// //       return res.status(400).json({
// //         message: "Invalid account ID",
// //       });
// //     }

// //     const account = await accountModel.findOne({
// //       _id: accountId,
// //       user: req.user._id,
// //     });

// //     if (!account) {
// //       return res.status(404).json({
// //         message: "Account not found or does not belong to you",
// //       });
// //     }

// //     const balance = await account.getBalance();

// //     return res.status(200).json({
// //       accountId: account._id,
// //       currency: account.currency,
// //       balance,
// //     });
// //   } catch (error) {
// //     console.error("Get account balance error:", error);

// //     return res.status(500).json({
// //       message: error.message || "Unable to retrieve account balance",
// //     });
// //   }
// // }

// // export default createAccountController;

// import accountModel from "../models/account.model.js";
// import mongoose from "mongoose";

// // POST /api/accounts
// async function createAccountController(req, res) {
//   try {
//     if (!req.user || !req.user._id) {
//       return res.status(401).json({
//         message: "Unauthorized. User authentication required.",
//       });
//     }

//     // MongoDB automatically generates the account _id.
//     const account = await accountModel.create({
//       user: req.user._id,
//     });

//     return res.status(201).json({
//       message: "Account created successfully",
//       account,
//     });
//   } catch (error) {
//     console.error("Create account error:", error);

//     return res.status(500).json({
//       message: error.message || "Unable to create account",
//     });
//   }
// }

// // GET /api/accounts
// export async function getUserAccountController(req, res) {
//   try {
//     if (!req.user || !req.user._id) {
//       return res.status(401).json({
//         message: "Unauthorized. User authentication required.",
//       });
//     }

//     const account = await accountModel.find({
//       user: req.user._id,
//     });

//     return res.status(200).json({
//       count: account.length,
//       account,
//     });
//   } catch (error) {
//     console.error("Get accounts error:", error);

//     return res.status(500).json({
//       message: error.message || "Unable to retrieve accounts",
//     });
//   }
// }

// // GET /api/accounts/balance/:accountId
// export async function getAccountBalanceController(req, res) {
//   try {
//     if (!req.user || !req.user._id) {
//       return res.status(401).json({
//         message: "Unauthorized. User authentication required.",
//       });
//     }

//     const { accountId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(accountId)) {
//       return res.status(400).json({
//         message: "Invalid account ID",
//       });
//     }

//     const account = await accountModel.findOne({
//       _id: accountId,
//       user: req.user._id,
//     });

//     if (!account) {
//       return res.status(404).json({
//         message: "Account not found or does not belong to you",
//       });
//     }

//     const balance = await account.getBalance();

//     return res.status(200).json({
//       accountId: account._id,
//       currency: account.currency,
//       balance,
//     });
//   } catch (error) {
//     console.error("Get account balance error:", error);

//     return res.status(500).json({
//       message: error.message || "Unable to retrieve account balance",
//     });
//   }
// }

// export default createAccountController;

import accountModel from "../models/account.model.js";
import mongoose from "mongoose";

// POST /api/accounts
async function createAccountController(req, res) {
  try {
    if (!req.user?._id) {
      return res.status(401).json({
        message: "Unauthorized user",
      });
    }

    const account = await accountModel.create({
      user: req.user._id,
    });

    return res.status(201).json({
      message: "Account created successfully",
      account,
    });
  } catch (error) {
    console.error("Create account error:", error);

    return res.status(500).json({
      message: error.message || "Unable to create account",
    });
  }
}

// GET /api/accounts
export async function getUserAccountController(req, res) {
  try {
    if (!req.user?._id) {
      return res.status(401).json({
        message: "Unauthorized user",
      });
    }

    const account = await accountModel.find({
      user: req.user._id,
    });

    return res.status(200).json({
      count: account.length,
      account,
    });
  } catch (error) {
    console.error("Get accounts error:", error);

    return res.status(500).json({
      message: error.message || "Unable to retrieve accounts",
    });
  }
}

// GET /api/accounts/balance/:accountId
export async function getAccountBalanceController(req, res) {
  try {
    const { accountId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(accountId)) {
      return res.status(400).json({
        message: "Invalid account ID",
      });
    }

    const account = await accountModel.findOne({
      _id: accountId,
      user: req.user._id,
    });

    if (!account) {
      return res.status(404).json({
        message: "Account not found or does not belong to you",
      });
    }

    const balance = await account.getBalance();

    return res.status(200).json({
      accountId: account._id,
      currency: account.currency,
      balance: balance,
    });
  } catch (error) {
    console.error("Get account balance error:", error);

    return res.status(500).json({
      message: error.message || "Unable to retrieve account balance",
    });
  }
}

export async function userLogoutController(req, res) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access. Token is missing.",
    });
  }
}

export default createAccountController;
