/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("organizations");
  collection.listRule = "@request.auth.id != ''";
  collection.viewRule = "@request.auth.id != ''";
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("organizations");
  collection.listRule = "";
  collection.viewRule = "";
  collection.createRule = "@request.auth.role = 'super_admin'";
  collection.updateRule = "@request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && id = @request.auth.organization_id)";
  collection.deleteRule = "@request.auth.role = 'admin' || @request.auth.role = 'super_admin'";
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
