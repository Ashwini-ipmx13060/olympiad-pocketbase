/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("roles");

  const record0 = new Record(collection);
    record0.id = "cvz8pnblnq8ekmr";
    record0.set("name", "Super Admin");
    record0.set("description", "Full system access");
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

  const record1 = new Record(collection);
    record1.id = "zzbdhud8rgye8g0";
    record1.set("name", "Admin");
    record1.set("description", "Organization admin with full access except system settings");
    record1.set("is_system_role", true);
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
    record2.id = "4ikls6w8tp8hmkz";
    record2.set("name", "Teacher");
    record2.set("description", "Can create and manage tests and questions");
    record2.set("is_system_role", true);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.id = "aszzdz1bzd3vob0";
    record3.set("name", "Student");
    record3.set("description", "Can take tests and view own results");
    record3.set("is_system_role", true);
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["aszzdz1bzd3vob0", "4ikls6w8tp8hmkz", "zzbdhud8rgye8g0", "cvz8pnblnq8ekmr"];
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
