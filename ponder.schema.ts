import { onchainTable, primaryKey } from "ponder";

export const Test = onchainTable(
  "test",
  (t) => ({
    id: t.integer(),
    message: t.text(),
  }),
  (table) => ({
    pk: primaryKey({ columns: [table.id] }),
  })
);
