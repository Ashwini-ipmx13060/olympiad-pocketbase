/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("users");
  collection.listRule = "@request.auth.id != '' || @request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && organization_id = @request.auth.organization_id)";
  collection.viewRule = "id = @request.auth.id || @request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && organization_id = @request.auth.organization_id)";
  collection.updateRule = "id = @request.auth.id || @request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && organization_id = @request.auth.organization_id)";
  collection.deleteRule = "@request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && organization_id = @request.auth.organization_id)";
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("users");
  collection.listRule = "@request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && organization_id = @request.auth.organization_id)";
  collection.viewRule = "id = @request.auth.id || @request.auth.role = 'super_admin' || (@request.auth.role = 'admin' && organization_id = @request.auth.organization_id)";
  collection.updateRule = "id = @request.auth.id || @request.auth.role = 'admin' || @request.auth.role = 'super_admin'";
  collection.deleteRule = "id = @request.auth.id";
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
