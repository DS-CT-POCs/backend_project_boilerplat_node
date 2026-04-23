import express from "express";
import { router } from "./routes";
import { notFound } from "./middlewares/not-found";
import { errorHandler } from "./middlewares/error-handler";

const app = express();

app.use(express.json());
app.use("/api/v1", router);
app.use("/api/v2", router);


app.use(notFound);
app.use(errorHandler);

export { app };
