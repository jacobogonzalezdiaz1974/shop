import { NextFunction, Request, Response } from "express";
import {
  checkOtpRestrictions,
  sendOtp,
  trackOtpRequests,
  validateRegistrationData,
} from "../utils/auth.helper";

import { ValidationError } from "packages/error-handler";
import prisma from "packages/libs/prisma";


export const userRegistration = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
try {
    validateRegistrationData(req.body, "user");
  const { name, email } = req.body;
  const existingUser = await prisma.users.findUnique({ where: email });
  if (existingUser) {
    return next(new ValidationError("Email already exists"));
  }
  await checkOtpRestrictions(email, next);
  await trackOtpRequests(email, next);
  await sendOtp(name, email, "user-activation-email");
  res.status(200).json({
    message: "Otp sent to email. Please check your email",
  });
} catch (error) {
  return next(error);
}
};
