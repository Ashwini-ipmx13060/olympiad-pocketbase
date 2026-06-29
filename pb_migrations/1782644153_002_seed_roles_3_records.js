/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("roles");

  const record0 = new Record(collection);
    record0.id = "kviv9q3mjedbbfj";
    record0.set("name", "Super Admin");
    record0.set("is_system_role", true);
    record0.set("organization_id", null);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.id = "9sygjvpuc00wv6c";
    record1.set("name", "Admin");
    record1.set("is_system_role", true);
    record1.set("organization_id", null);
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.id = "q3dcysedc9zmanh";
    record2.set("name", "Student");
    record2.set("is_system_role", true);
    record2.set("organization_id", null);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["q3dcysedc9zmanh", "9sygjvpuc00wv6c", "kviv9q3mjedbbfj"];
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
