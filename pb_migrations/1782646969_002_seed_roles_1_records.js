/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("roles");

  const record0 = new Record(collection);
    record0.id = "8j56ciey6ho6iae";
    record0.set("name", "student");
    record0.set("description", "Student role with limited permissions");
    record0.set("is_system_role", true);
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
  const seededRecordIds = ["8j56ciey6ho6iae"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("roles", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
