import User from "../models/User.js";

export const register = async (req, res) => {
  console.log(req.body);
  
  try {
    const { email, password } = req.body;

    // Validate
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Create user
    const newUser = await User.create({ email, password });

    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "User registration failed",
      error: error.message,
    });
  }
};
