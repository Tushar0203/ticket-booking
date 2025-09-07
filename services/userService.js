import { z } from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../primsaClient.js";
import { JWT_SECRET } from "../config.js";

export const signupUserService = async ({ username, email, password }) => {
  const userSchema = z.object({
    username: z.string().min(1, "Username is required"),
    email: z.email(),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

  const parsedData = userSchema.safeParse({ username, email, password });
  if (!parsedData.success) {
    return { success: false, error: parsedData.error.errors, status: 400 };
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });
  if (existingUser) {
    return {
      success: false,
      message: "Email already taken/Incorrect inputs",
      status: 409,
    };
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const newUser = await prisma.user.create({
    data: { username, email, password: hashedPassword },
  });

  const token = jwt.sign({ userId: newUser.id }, JWT_SECRET);
  return {
    success: true,
    message: "User created successfully",
    token,
    status: 201,
  };
};

export const loginUserService = async ({ email, password }) => {
  const signinBody = z.object({
    email: z.email(),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

  const parsedData = signinBody.safeParse({ email, password });
  if (!parsedData.success) {
    return { success: false, message: "Incorrect inputs", errors: parsedData.error.errors, status: 400 };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { success: false, message: "Invalid email or password", status: 401 };
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return { success: false, message: "Invalid email or password", status: 401 };
  }

  const token = jwt.sign({ userId: user.id }, JWT_SECRET);
  return { success: true, message: "Login successful", token, status: 200 };
};
