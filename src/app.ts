import express from "express";
import { pricesRouter } from "./api/prices.route";

export const app = express();
app.use("/prices", pricesRouter);