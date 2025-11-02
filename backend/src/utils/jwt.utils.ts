import jwt from "jsonwebtoken";
import { Response } from "express";

export const generateAccessToken = (userId: string): string => {
  const secret = process.env.JWT_ACCESS_SECRET || "default_access_secret";
  const expiresIn = process.env.JWT_ACCESS_EXPIRY || "15m";

  return jwt.sign({ userId }, secret, { expiresIn } as jwt.SignOptions);
};

export const generateRefreshToken = (userId: string): string => {
  const secret = process.env.JWT_REFRESH_SECRET || "default_refresh_secret";
  const expiresIn = process.env.JWT_REFRESH_EXPIRY || "7d";

  return jwt.sign({ userId }, secret, { expiresIn } as jwt.SignOptions);
};

export const setAuthCookies = (
  res: Response,
  accessToken: string,
  refreshToken: string
): void => {
  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

export const clearAuthCookies = (res: Response): void => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
};
