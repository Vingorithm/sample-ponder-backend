import { Hono } from "hono";
import { db } from "ponder:api";
import { Test } from "ponder:schema";

// menggunakan Hono sebagai provider API, sebutannya data access layer (DAL)
const app = new Hono();

// list api yang dipake
app.get("/", (c) => c.text("Ponder API running"));

app.get("/test", async (c) => {
  const rows = await db.select().from(Test);
  return c.json(rows);
});

export default app;
