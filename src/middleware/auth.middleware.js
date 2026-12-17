import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import blacklistModel from "../models/blackList.model.js";

export default async function authMiddleware(req, res, next) {
  try {
    // Get token from cookie or Authorization header
    const token =
      req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access. Token is missing.",
      });
    }

    const isBlacklisted = await blacklistModel.findOne({ token });

    if (isBlacklisted) {
      return res.status(401).json({
        message: "Unauthorized access. Token is Invalid.",
      });
    }
    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user in database
    const user = await userModel.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found.",
      });
    }

    // Attach user to request
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
}

export async function authSystemUserMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access. Token is missing.",
    });
  }
  const isBlacklisted = await blacklistModel.findOne({ token });
  if (isBlacklisted) {
    return res.status(401).json({
      message: "Unauthorized access. Token is Invalid.",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.userId).select("+systemUser");

    // if (!user) {
    //   return res.status(401).json({
    //     message: "User not found.",
    //   });
    // }

    if (!user.systemUser) {
      return res.status(403).json({
        message: "Forbidden access. This user is not a system user.",
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    console.error("System user authentication error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
}
