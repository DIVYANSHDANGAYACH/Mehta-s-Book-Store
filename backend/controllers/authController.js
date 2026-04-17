import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { makeId, readCollection, writeCollection } from "../utils/jsonStore.js";
import { appendUserToExcel } from "../utils/excelExporter.js";

const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  wishlist: user.wishlist ?? []
});

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long." });
    }

    const users = await readCollection("users");
    const normalizedEmail = email.toLowerCase();
    const existingUser = users.find((item) => item.email === normalizedEmail);
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const now = new Date().toISOString();
    const user = {
      _id: makeId(),
      name,
      email: normalizedEmail,
      password: hashedPassword,
      wishlist: [],
      createdAt: now,
      updatedAt: now
    };
    users.push(user);
    await writeCollection("users", users);

    appendUserToExcel(user);

    return res.status(201).json({
      message: "Registration successful.",
      token: generateToken(user._id),
      user: sanitizeUser(user)
    });
  } catch (error) {
    return res.status(500).json({ message: "Registration failed.", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const users = await readCollection("users");
    const user = users.find((item) => item.email === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    return res.json({
      message: "Login successful.",
      token: generateToken(user._id),
      user: sanitizeUser(user)
    });
  } catch (error) {
    return res.status(500).json({ message: "Login failed.", error: error.message });
  }
};

const getCurrentUser = async (req, res) => {
  return res.json({ user: req.user });
};

export { registerUser, loginUser, getCurrentUser };
