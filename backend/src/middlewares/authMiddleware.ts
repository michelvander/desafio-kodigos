
import jwt from "jsonwebtoken";

export function authMiddleware(req: any, res: any, next: any) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  const decoded: any = jwt.verify(token, "secret");
  req.userId = decoded.sub;
  next();
}
