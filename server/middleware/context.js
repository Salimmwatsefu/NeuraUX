import { verifyToken } from "../utils/jwt.js";
import { getUserById } from "../db.js";

export async function contextMiddleware(req, res, next) {
  let user = null;

  try {
    const token = req.cookies.token;

    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        user = await getUserById(decoded.userId);
        if (!user) {
          res.clearCookie("token");
        }
      } else {
        res.clearCookie("token");
      }
    }
  } catch (error) {
    console.error("Context middleware error:", error);
    user = null;
  }

  req.user = user;
  next();
}
