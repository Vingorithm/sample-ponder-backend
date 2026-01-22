import { ponder } from "ponder:registry";

// inital run mulainya disini
ponder.on("DummyContract:Test", async ({ event, context }) => {
  if (process.env.NODE_ENV === "development") {
    console.log(event);
    }
});