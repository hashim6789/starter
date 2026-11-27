import express from "express";
import { appRoutes } from "./appRoutes.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", appRoutes);

export { app };