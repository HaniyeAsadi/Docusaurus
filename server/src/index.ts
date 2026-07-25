import express from "express";
import publishRouter from "./routes/publish";

const app = express();

app.use(express.json());

app.listen(5000, () => {
    console.log("Server Started");
});

app.use("/", publishRouter);