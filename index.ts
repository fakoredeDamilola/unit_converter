import express from "express";
import { convertToOtherUnit } from "./utils/functions";

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.post("/convert/:type", (req, res) => {
  try {
    const params = req.params.type;
    const body = req.body;
    const response = convertToOtherUnit(params, body);
    return res.json({ status: 200, response, message: "success" });
  } catch (error: any) {
    return res.json({ status: 500, message: error.message });
  }
});

app.listen(3333, () => {
  console.log("Server started on port 3333");
});
