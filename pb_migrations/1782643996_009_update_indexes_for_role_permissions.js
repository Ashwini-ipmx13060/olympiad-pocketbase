/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("role_permissions");
  collection.indexes.push("CREATE UNIQUE INDEX idx_role_permissions_role_id_permission_id ON role_permissions (role_id, permission_id)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("role_permissions");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_role_permissions_role_id_permission_id"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
