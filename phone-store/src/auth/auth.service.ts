import { authLoginDto, authSingupDto } from "./auth.dto";
import { authModel } from "./auth.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const authSingup = async (data: authSingupDto) => {
  const { email } = data;
  const exitsUser = await authModel.findOne({ email });

  if (exitsUser) throw new Error("User already exists with this email");

  const payload = {
    fullname: data.fullname,
    email: data.email,
    password: data.password,
    role: data.role,
  };

  const user = await authModel.create(payload);
  return user;
};

export const authLogin = async (data: authLoginDto) => {
  const { email, password } = data;
  const user = await authModel.findOne({ email });

  if (!user) throw new Error("Invalid Requested!");

  const isLogin = await bcrypt.compare(password, user.password);

  if (!isLogin) throw new Error("Invalid Password");

  const payload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "1d",
  });
  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: "7d" },
  );
  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      fullname: user.fullname,
      email: user.email,
      role: user.role,
    },
  };
};

export const getProfileService = async (userId: string) => {
  const profile = await authModel
    .findById(userId)
    .populate("fullname email role")
    .lean();

  if (!profile) {
    throw new Error("Profile not found");
  }

  return profile;
};

export const logout = async () => {
  try {
    return {
      message: "Logout successful",
    };
  } catch (error) {
    throw error;
  }
};
