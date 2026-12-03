import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model";
import { generateToken } from "../utils/token";

export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email, password } = req.body ?? {};
    if (
      typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof password !== "string" || !password.trim() ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({ message: "Valid name, email and password are required (password maximum: 72 bytes)" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name: name.trim(), email: normalizedEmail, password: hashedPassword });
    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.error("Registration failed:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || Buffer.byteLength(password, "utf8") > 72 || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = generateToken({ id: String(user._id), email: user.email, role: user.role });
    return res.status(200).json({ token });
  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
