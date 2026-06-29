/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("coupons");
  collection.indexes.push("CREATE UNIQUE INDEX idx_coupons_code ON coupons (code)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("coupons");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_coupons_code"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
