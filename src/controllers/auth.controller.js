// import userModel from "../models/user.model.js";
// import jwt from "jsonwebtoken";
// import emailService from "../services/email.service.js";

// // User Register Controller
// async function userRegisterController(req, res) {
//   try {
//     const { email, password, name } = req.body;

//     const isUserAlreadyExists = await userModel.findOne({
//       email: email,
//     });

//     if (isUserAlreadyExists) {
//       return res.status(422).json({
//         message: "User already exists with email",
//         status: "failed",
//       });
//     }

//     const user = await userModel.create({
//       email,
//       password,
//       name,
//     });

//     const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "3d",
//     });

//     res.cookie("token", token);

//     return res.status(201).json({
//       user: {
//         _id: user._id,
//         email: user.email,
//         name: user.name,
//       },
//       token,
//     });
//     try {
//       await emailService.sendRegisterationEmail(user.email, user.name);
//     } catch (emailError) {
//       console.log("Registration email error:", emailError.message);
//     }
//   } catch (error) {
//     console.log("Register page Error", error);

//     return res.status(500).json({
//       message: "Internal server error",
//       status: "failed",
//     });
//   }
// }

// /**
//  * User Register Controller
//  * POST /api/auth/register
//  */

// // User Login Controller
// async function userLoginController(req, res) {
//   try {
//     const { email, password } = req.body;

//     const user = await userModel.findOne({ email });

//     if (!user) {
//       return res.status(401).json({
//         message: "Email or password is invalid",
//       });
//     }

//     const isValidPassword = await user.comparePassword(password);

//     if (!isValidPassword) {
//       return res.status(401).json({
//         message: "Email or password is invalid",
//       });
//     }

//     const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "3d",
//     });

//     res.cookie("token", token);

//     return res.status(200).json({
//       user: {
//         _id: user._id,
//         email: user.email,
//         name: user.name,
//       },
//       token,
//     });
//   } catch (error) {
//     console.log("Login page Error", error);

//     return res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// }

// /**
//  * User Login Controller
//  * POST /api/auth/login
//  */

// export { userRegisterController, userLoginController };

import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import emailService from "../services/email.service.js";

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

// User Login Controller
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
 * User Login Controller
 * POST /api/auth/login
 */

// Export Controllers
export { userRegisterController, userLoginController };
