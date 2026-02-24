import Express from "express";
import helmet from "helmet";
import cors from "cors";
import * as routes from "@/routes/index.js";
import * as middlewares from "@/middlewares/index.js";

// Config
const PORT = process.env.PORT || 9000;

// App
const app = Express();

// Options
app.use(helmet());
app.use(Express.json());

// Cors
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  }),
);

// Routes
app.use("/api/v1/auth", routes.AuthRouter);

// Not found
app.use(middlewares.notFoundRouteHandler);

// Error
app.use(middlewares.errorHandler);

// Listener
app.listen(PORT, () => {
  console.log(`Port is running on port: ${PORT}`);
});
