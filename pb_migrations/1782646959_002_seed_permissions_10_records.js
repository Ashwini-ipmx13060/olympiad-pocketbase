/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("permissions");

  const record0 = new Record(collection);
    record0.id = "9noeqk39mcjgwvl";
    record0.set("name", "users.manage");
    record0.set("description", "Manage user accounts and profiles");
    record0.set("resource", "users");
    record0.set("action", "manage");
    record0.set("category", "user_management");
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
    record1.id = "qyuucclf2nd2sb8";
    record1.set("name", "tests.create");
    record1.set("description", "Create new tests");
    record1.set("resource", "tests");
    record1.set("action", "create");
    record1.set("category", "test_management");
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
    record2.id = "noekkzt1rl2odjz";
    record2.set("name", "tests.manage");
    record2.set("description", "Manage tests (edit, delete, publish)");
    record2.set("resource", "tests");
    record2.set("action", "manage");
    record2.set("category", "test_management");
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
    record3.id = "qx0vkgfje607n0s";
    record3.set("name", "questions.create");
    record3.set("description", "Create new questions");
    record3.set("resource", "questions");
    record3.set("action", "create");
    record3.set("category", "question_management");
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.id = "u72z12dzod952cf";
    record4.set("name", "questions.manage");
    record4.set("description", "Manage questions (edit, delete)");
    record4.set("resource", "questions");
    record4.set("action", "manage");
    record4.set("category", "question_management");
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record5 = new Record(collection);
    record5.id = "n4uholqqvtph19i";
    record5.set("name", "reports.view");
    record5.set("description", "View reports and analytics");
    record5.set("resource", "reports");
    record5.set("action", "view");
    record5.set("category", "reporting");
  try {
    app.save(record5);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record6 = new Record(collection);
    record6.id = "otqv0r9w3mxri7c";
    record6.set("name", "organization.manage");
    record6.set("description", "Manage organization settings");
    record6.set("resource", "organization");
    record6.set("action", "manage");
    record6.set("category", "organization");
  try {
    app.save(record6);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record7 = new Record(collection);
    record7.id = "eu57r3vv123t2lw";
    record7.set("name", "system.manage");
    record7.set("description", "Manage system settings and configuration");
    record7.set("resource", "system");
    record7.set("action", "manage");
    record7.set("category", "system");
  try {
    app.save(record7);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record8 = new Record(collection);
    record8.id = "gyddylahbrtmtkm";
    record8.set("name", "tests.take");
    record8.set("description", "Take tests and submit answers");
    record8.set("resource", "tests");
    record8.set("action", "take");
    record8.set("category", "test_management");
  try {
    app.save(record8);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record9 = new Record(collection);
    record9.id = "2m0blnnumt850b7";
    record9.set("name", "results.view");
    record9.set("description", "View test results");
    record9.set("resource", "results");
    record9.set("action", "view");
    record9.set("category", "reporting");
  try {
    app.save(record9);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["2m0blnnumt850b7", "gyddylahbrtmtkm", "eu57r3vv123t2lw", "otqv0r9w3mxri7c", "n4uholqqvtph19i", "u72z12dzod952cf", "qx0vkgfje607n0s", "noekkzt1rl2odjz", "qyuucclf2nd2sb8", "9noeqk39mcjgwvl"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("permissions", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
