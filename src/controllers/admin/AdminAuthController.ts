import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { AdminUser } from "@/models/AdminUser";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "@/utils/jwt";
import { sendSuccessResponse } from "@/utils/helpers";
import { AppError } from "@/middlewares/shared/errorHandler";
import { HTTP_STATUS, ERROR_CODES, ROLE_PERMISSIONS } from "@/utils/constants";

export class AdminAuthController {
  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await AdminUser.findById(req.admin?.userId)
        .select("-password")
        .exec();
      if (!user)
        throw new AppError(
          "User not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.NOT_FOUND,
        );
      const perms = user.permissions?.length
        ? user.permissions
        : ROLE_PERMISSIONS[user.role] || [];
      return sendSuccessResponse(res, {
        admin: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          role: user.role,
          permissions: perms,
          lastLogin: user.lastLogin,
        },
      });
    } catch (err) {
      next(err);
    }
  };

  changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { currentPassword, newPassword } = req.body;
      if (!currentPassword || !newPassword || String(newPassword).length < 8) {
        throw new AppError(
          "Invalid password input",
          HTTP_STATUS.BAD_REQUEST,
          ERROR_CODES.VALIDATION_ERROR,
        );
      }
      const user = await AdminUser.findById(req.admin?.userId).exec();
      if (!user)
        throw new AppError(
          "User not found",
          HTTP_STATUS.NOT_FOUND,
          ERROR_CODES.NOT_FOUND,
        );
      const ok = await bcrypt.compare(currentPassword, user.password);
      if (!ok)
        throw new AppError(
          "Current password is incorrect",
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.INVALID_CREDENTIALS,
        );
      user.password = await bcrypt.hash(newPassword, 10);
      await user.save();
      return sendSuccessResponse(res, null, "Password updated");
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;
      const user = await AdminUser.findOne({ email, deletedAt: null }).exec();
      if (!user || !user.isActive) {
        throw new AppError(
          "Invalid credentials",
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.INVALID_CREDENTIALS,
        );
      }
      if (user.isLocked && user.lockedUntil && user.lockedUntil > new Date()) {
        throw new AppError(
          "Account locked",
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.AUTHENTICATION_ERROR,
        );
      }
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) {
        user.loginAttempts = (user.loginAttempts || 0) + 1;
        if (user.loginAttempts >= 5) {
          user.isLocked = true;
          user.lockedUntil = new Date(Date.now() + 30 * 60 * 1000);
        }
        await user.save();
        throw new AppError(
          "Invalid credentials",
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.INVALID_CREDENTIALS,
        );
      }
      user.loginAttempts = 0;
      user.isLocked = false;
      user.lockedUntil = undefined;
      user.lastLogin = new Date();
      await user.save();

      const perms = user.permissions?.length
        ? user.permissions
        : ROLE_PERMISSIONS[user.role] || [];
      const payload = {
        userId: String(user._id),
        email: user.email,
        role: user.role,
        permissions: perms,
      };
      const accessToken = signAccessToken(payload);
      const refreshToken = signRefreshToken(payload);

      return sendSuccessResponse(res, {
        accessToken,
        refreshToken,
        admin: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          permissions: perms,
        },
      });
    } catch (err) {
      next(err);
    }
  };

  logout = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccessResponse(res, null, "Logged out");
    } catch (err) {
      next(err);
    }
  };

  refresh = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = req.body;
      const payload = verifyRefreshToken(refreshToken);
      const newAccess = signAccessToken({
        userId: payload.userId,
        email: payload.email,
        role: payload.role,
        permissions: payload.permissions,
      });
      return sendSuccessResponse(res, { accessToken: newAccess });
    } catch (err) {
      next(
        new AppError(
          "Invalid refresh token",
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.INVALID_TOKEN,
        ),
      );
    }
  };
}
