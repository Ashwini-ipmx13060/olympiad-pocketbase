/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("rankings");
  collection.indexes.push("CREATE UNIQUE INDEX idx_rankings_test_id_student_id ON rankings (test_id, student_id)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("rankings");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_rankings_test_id_student_id"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
