import { getUserById } from "../db.js";
import { verifyToken } from "../utils/jwt.js";

export async function authMiddleware(req, res, next) {
  try {
    // Get token from cookie
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Verify token
    const decoded = verifyToken(token);
    if (!decoded) {
      res.clearCookie("token");
      return res.status(401).json({ error: "Invalid or expired token" });
    }

    // Get user from database
    const user = await getUserById(decoded.userId);
    if (!user) {
      res.clearCookie("token");
      return res.status(401).json({ error: "User not found" });
    }

    // Attach user to request (without password)
    const { password, ...userWithoutPassword } = user;
    req.user = userWithoutPassword;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function optionalAuthMiddleware(req, res, next) {
  try {
    const token = req.cookies.token;

    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      res.clearCookie("token");
      req.user = null;
      return next();
    }

    const user = await getUserById(decoded.userId);
    if (!user) {
      res.clearCookie("token");
      req.user = null;
      return next();
    }

    const { password, ...userWithoutPassword } = user;
    req.user = userWithoutPassword;
    next();
  } catch (error) {
    console.error("Optional auth middleware error:", error);
    req.user = null;
    next();
  }
}
