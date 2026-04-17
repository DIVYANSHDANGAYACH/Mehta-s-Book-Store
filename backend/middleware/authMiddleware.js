import jwt from "jsonwebtoken";
import { readCollection } from "../utils/jsonStore.js";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization || "";

  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized. Missing token." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const users = await readCollection("users");
    const user = users.find((item) => item._id === decoded.id);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized. User not found." });
    }

    req.user = { _id: user._id, name: user.name, email: user.email };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized. Invalid token." });
  }
};

export default authMiddleware;
