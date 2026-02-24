import { CustomError } from "@/lib/customError.js";
import { NextFunction, Request, Response } from "express";

export async function errorHandler(
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  return res.status(err.status).json({
    success: false,
    error: err.message,
    data: null,
  });
}
