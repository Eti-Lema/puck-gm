import express from "express"

const app = express()
const port = 3000;

app.use(express.json())

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    application: "Puck GM",
  });
});

app.listen(port, () => {
  console.log(`Puck GM API: http://localhost:${port}`);
})
