/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("user_roles");

  const record0 = new Record(collection);
    record0.id = "9tlprk5motg30ne";
    const record0_user_idLookup = app.findFirstRecordByFilter("users", "email='admin@olympiad.test'");
    if (!record0_user_idLookup) { throw new Error("Lookup failed for user_id: no record in 'users' matching \"email='admin@olympiad.test'\""); }
    record0.set("user_id", record0_user_idLookup.id);
    const record0_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record0_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record0.set("role_id", record0_role_idLookup.id);
    const record0_organization_idLookup = app.findFirstRecordByFilter("organizations", "slug='system'");
    if (!record0_organization_idLookup) { throw new Error("Lookup failed for organization_id: no record in 'organizations' matching \"slug='system'\""); }
    record0.set("organization_id", record0_organization_idLookup.id);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["9tlprk5motg30ne"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("user_roles", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
