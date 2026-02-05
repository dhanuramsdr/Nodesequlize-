import { userModel } from "../models/User.js";
import { generateToken } from "../utilities/jwtUtility.js";
import { comparePassword } from "../utilities/PasswordHasher.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const result = await userModel.create({ name, email, password });
    if (!result) {
      res.status(404).json({
        message: "register get error",
      });
    }
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: result.id,
        name: result.name,
        email: result.email,
        // Don't send password back
      },
    });
  } catch (error) {
      console.log(error);

      res.status(500).json({
        message: "internal error",
      });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user by email - FIXED: use options object
    const user = await userModel.findOne({
      where: { email },
    });

    // Check if user exists
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Verify password
    const verifiedPassword = comparePassword(password, user.password);

    if (!verifiedPassword) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    // Generate token
    const token = await generateToken(user.id, user.email);

    if (!token) {
      return res.status(500).json({
        message: "Error generating token",
      });
    }

    // Send success response
    res.status(200).json({
      message: "Login successful",
      token,
      data: {
        userId: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Login error:", error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const userid = req.user.userId;
    console.log("userid", userid);

    const result = await userModel.findByPk(userid);
    console.log("result", result);

    if (!result) {
      return res.status(404).json({
        message: "cant able to fet the user details",
      });
    }
    res.status(200).json({
      message: "succes",
      data: result,
    });
  } catch (error) {
    console.log("User detailes error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("from params", id);

    const userid = parseInt(id);

    const existingUser = await userModel.findByPk(userid);
    const hasChanges = Object.keys(req.body).some((key) => {
      return req.body[key] !== existingUser[key];
    });
    if (!hasChanges) {
      return res.status(400).json({
        message: "No changes detected - values are the same",
      });
    }
    const [updated] = await userModel.update(req.body, {
      where: { id: userid },
      individualHooks: true,
    });
    if (!updated) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await userModel.findByPk(userid, {
      attributes: { exclude: ["password"] },
    });
    res.status(200).json({
      message: "Updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userid = parseInt(id);

    const user = await userModel.findByPk(userid);
    console.log("user", user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    await userModel.destroy({
      where: { id: userid },
    });

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log("Delete error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
