import jwt from "jsonwebtoken";

export const generateToken = (userId, email) => {
  if (!process.env.JWT_SECRET) {
    console.log("invalies screate key");
  }
  return jwt.sign(
    {
      userId,
      email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXP || "24h",
    }
  );
};

export const authenticatedToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    let token;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    } else {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log("Decoded token:", decoded);
    next();
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "server error",
    });
  }
};
