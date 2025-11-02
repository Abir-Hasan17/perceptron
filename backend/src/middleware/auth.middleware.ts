import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, UserRole } from "../models/user.model";
import { generateAccessToken } from "../utils/jwt.utils";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token = req.cookies.accessToken;

    if (!token) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as {
        userId: string;
      };
      const user = await User.findById(decoded.userId).select("-password");

      if (!user) {
        res.status(401).json({ message: "User not found" });
        return;
      }

      if (user.status !== "active") {
        res.status(403).json({ message: "Account is suspended or banned" });
        return;
      }

      req.user = user;
      next();
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
          res
            .status(401)
            .json({ message: "Token expired, please login again" });
          return;
        }

        try {
          const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET!
          ) as { userId: string };

          const user = await User.findById(decoded.userId).select("-password");

          if (!user || user.status !== "active") {
            res.status(401).json({ message: "Invalid refresh token" });
            return;
          }

          // Generate new access token
          const newAccessToken = generateAccessToken(String(user._id));

          // Set new access token cookie
          res.cookie("accessToken", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000, // 15 minutes
          });

          req.user = user;
          next();
        } catch (refreshError) {
          res
            .status(401)
            .json({ message: "Invalid refresh token, please login again" });
          return;
        }
      } else {
        res.status(401).json({ message: "Invalid token" });
        return;
      }
    }
  } catch (error) {
    res.status(401).json({ message: "Authentication failed" });
  }
};

export const authorize = (...roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        message: "You do not have permission to access this resource",
      });
      return;
    }

    next();
  };
};

export const checkSellerPermission = (requiredRole?: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || req.user.role !== UserRole.SELLER) {
      res.status(403).json({ message: "Seller access required" });
      return;
    }

    if (
      requiredRole &&
      req.user.sellerRole !== requiredRole &&
      req.user.sellerRole !== "manager"
    ) {
      res.status(403).json({ message: "Insufficient seller permissions" });
      return;
    }

    next();
  };
};
