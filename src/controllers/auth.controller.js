import jwt from "jsonwebtoken";
/**
 *Data Base Schema Files import
 */
import userModel from "../models/user.model.js";
import emailService from "../services/email.service.js";
import blacklistModel from "../models/blackList.model.js";

// User Register Controller
async function userRegisterController(req, res) {
  try {
    const { email, password, name } = req.body;

    // Check if user already exists
    const isUserAlreadyExists = await userModel.findOne({
      email: email,
    });

    if (isUserAlreadyExists) {
      return res.status(422).json({
        message: "User already exists with email",
        status: "failed",
      });
    }

    // Create new user
    const user = await userModel.create({
      email,
      password,
      name,
    });

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });

    // Set cookie
    res.cookie("token", token);

    // Send registration email
    try {
      await emailService.sendRegisterationEmail(user.email, user.name);

      console.log("Registration email sent!");
    } catch (emailError) {
      console.error("Registration email error:", emailError.message);
    }

    // Send response
    return res.status(201).json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
      message: "User registered successfully",
    });
  } catch (error) {
    console.log("Register page Error", error);

    return res.status(500).json({
      message: "Internal server error",
      status: "failed",
    });
  }
}

/**
 * User Register Controller
 * POST /api/auth/register
 */
async function userLoginController(req, res) {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Email or password is invalid",
      });
    }

    // Compare password
    const isValidPassword = await user.comparePassword(password);

    if (!isValidPassword) {
      return res.status(401).json({
        message: "Email or password is invalid",
      });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });

    // Set cookie
    res.cookie("token", token);

    // Send response
    return res.status(200).json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
      message: "Login successful",
    });
  } catch (error) {
    console.log("Login page Error", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

/**
 * User Logout Controller
 * POST /api/auth/logout
 */
async function userLogoutController(req, res) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(400).json({
      message: "Unauthorized access. Token is missing.",
    });
  }
  res.cookie("token", "");
  await blacklistModel.create({ token: token });

  res.status(200).json({
    message: "Logout successful",
  });
}

const authController = {
  userLoginController,
  userRegisterController,
  userLogoutController,
};

export default authController;
