/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("user_roles");
  collection.indexes.push("CREATE UNIQUE INDEX idx_user_roles_user_id_role_id_organization_id ON user_roles (user_id, role_id, organization_id)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("user_roles");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_user_roles_user_id_role_id_organization_id"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
