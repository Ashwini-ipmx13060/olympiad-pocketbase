/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("users");
  const record = new Record(collection);
  record.id = "9hpztlmxestcj3z";
  record.set("email", "admin@olympiad.test");
  record.setPassword("Admin@123456");
  record.set("first_name", "Administrator");
  record.set("last_name", "System");
  record.set("is_active", true);
  record.set("is_email_verified", true);
  record.set("organization_id", null);
  record.set("deleted_at", null);
  record.set("role", "super_admin");
  try {
    return app.save(record);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
      return;
    }
    throw e;
  }
}, (app) => {
  try {
    const record = app.findRecordById("users", "9hpztlmxestcj3z");
    return app.delete(record);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Auth record not found, skipping rollback");
      return;
    }
    throw e;
  }
})
