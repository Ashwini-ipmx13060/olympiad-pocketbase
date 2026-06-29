/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("results");
  collection.indexes.push("CREATE UNIQUE INDEX idx_results_attempt_id ON results (attempt_id)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("results");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_results_attempt_id"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
