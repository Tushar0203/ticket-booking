import { signupUserService, loginUserService } from "../services/userService.js";

export const userSignupController = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const result = await signupUserService({ username, email, password });
    res.status(result.status).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const userLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginUserService({ email, password });
    res.status(result.status).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
