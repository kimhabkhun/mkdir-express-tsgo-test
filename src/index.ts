import express, { Request, Response } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Express + TypeScript compiled by tsgo",
    compiler: "Go-based TypeScript compiler",
  });
});

app.get("/hello/:name", (req: Request, res: Response) => {
  const name = req.params.name;

  res.json({
    message: `Hello ${name}`,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});