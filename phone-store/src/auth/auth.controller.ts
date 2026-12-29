import { Request, Response, Router } from "express";
import { authLogin, authSignup } from "./auth.dto";
import * as authService from "./auth.service";
import { AuthRequest } from "./auth.interface";
import { authMiddleware } from "./auth.middleware";

export const authController = Router();

authController.post("/signup", async (req: Request, res: Response) => {
  try {
    const body = req.body;
    const result = authSignup.safeParse(body);
    if (!result.success)
      return res.status(400).json({ errors: result.error.issues });
    const user = await authService.authSingup(result.data);
    res.status(200).json(user);
  } catch (err) {
    if (err instanceof Error) res.status(500).json({ message: err.message });
  }
});

authController.post("/login", async (req: Request, res: Response) => {
  try {
    const body = req.body;
    const result = authLogin.safeParse(body);
    if (!result.success)
      return res.status(400).json({ errors: result.error.issues });
    const user = await authService.authLogin(result.data);

    res.cookie("accessToken", user.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      sameSite: "lax",
    });

    res.cookie("refreshToken", user.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      sameSite: "lax",
    });

    res.cookie("role", user.user.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      sameSite: "lax",
    });

    res.status(200).json({
      message: "Login Successfully",
      data: {
        user: user.user,
        token: user.accessToken,
      },
    });
  } catch (err) {
    if (err instanceof Error) res.status(500).json({ message: err.message });
  }
});

authController.post("/logout", async (req: Request, res: Response) => {
  try {
    const signOut = await authService.logout();
    const cookieOption = {
      httpOnly: true,
      maxAge: Number(process.env.COOKIE_ACCESS_MAX_AGE),
      secure: process.env.NODE_ENV === "dev" ? false : true,
      sameSite: "lax" as const,
    };
    res.clearCookie("accessToken", cookieOption);
    res.clearCookie("refreshToken", cookieOption);

    res.status(201).json({
      message: signOut.message,
    });
  } catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ message: err.message });
  }
});

authController.get(
  "/profile",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      await authService.getProfileService(userId);

      return res.status(200).json({
        message: "profile Get Success",
      });
    } catch (err) {
      if (err instanceof Error) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }
    }
  },
);
