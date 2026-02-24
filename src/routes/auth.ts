import { Router } from "express";
import * as AuthController from "@/controllers/auth.js";

const AuthRouter = Router();

// Login
AuthRouter.post("/login", AuthController.login);

export default AuthRouter;
