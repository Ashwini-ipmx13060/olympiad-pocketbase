/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("permissions");

  const record0 = new Record(collection);
    record0.id = "ti8vu2ljse5gikd";
    record0.set("name", "user_management_create");
    record0.set("resource", "user_management");
    record0.set("action", "create");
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
    record1.id = "gjse7gkmpnhphrn";
    record1.set("name", "user_management_read");
    record1.set("resource", "user_management");
    record1.set("action", "read");
    record1.set("category", "user_management");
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
    record2.id = "zl4se5uwc1aljdg";
    record2.set("name", "user_management_update");
    record2.set("resource", "user_management");
    record2.set("action", "update");
    record2.set("category", "user_management");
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
    record3.id = "gfvyzzadnx3sjxo";
    record3.set("name", "user_management_delete");
    record3.set("resource", "user_management");
    record3.set("action", "delete");
    record3.set("category", "user_management");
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
    record4.id = "ic8rh1desodsgym";
    record4.set("name", "question_management_create");
    record4.set("resource", "question_management");
    record4.set("action", "create");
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
    record5.id = "c5h2fe8nzw3cq57";
    record5.set("name", "question_management_read");
    record5.set("resource", "question_management");
    record5.set("action", "read");
    record5.set("category", "question_management");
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
    record6.id = "il08r7wpmrr70ld";
    record6.set("name", "question_management_update");
    record6.set("resource", "question_management");
    record6.set("action", "update");
    record6.set("category", "question_management");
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
    record7.id = "3z9f5hpsce9j750";
    record7.set("name", "question_management_delete");
    record7.set("resource", "question_management");
    record7.set("action", "delete");
    record7.set("category", "question_management");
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
    record8.id = "rp9d48qa2rf7dn0";
    record8.set("name", "test_management_create");
    record8.set("resource", "test_management");
    record8.set("action", "create");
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
    record9.id = "km9hinsmro69veu";
    record9.set("name", "test_management_read");
    record9.set("resource", "test_management");
    record9.set("action", "read");
    record9.set("category", "test_management");
  try {
    app.save(record9);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record10 = new Record(collection);
    record10.id = "1ugd2kcsej05s4l";
    record10.set("name", "test_management_update");
    record10.set("resource", "test_management");
    record10.set("action", "update");
    record10.set("category", "test_management");
  try {
    app.save(record10);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record11 = new Record(collection);
    record11.id = "expu4nvsezg7by0";
    record11.set("name", "test_management_delete");
    record11.set("resource", "test_management");
    record11.set("action", "delete");
    record11.set("category", "test_management");
  try {
    app.save(record11);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record12 = new Record(collection);
    record12.id = "56v567vj7w7xsqb";
    record12.set("name", "organization_management_create");
    record12.set("resource", "organization_management");
    record12.set("action", "create");
    record12.set("category", "organization_management");
  try {
    app.save(record12);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record13 = new Record(collection);
    record13.id = "u1f80jzx47ion1b";
    record13.set("name", "organization_management_read");
    record13.set("resource", "organization_management");
    record13.set("action", "read");
    record13.set("category", "organization_management");
  try {
    app.save(record13);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record14 = new Record(collection);
    record14.id = "n4brcpj80y8bcrt";
    record14.set("name", "organization_management_update");
    record14.set("resource", "organization_management");
    record14.set("action", "update");
    record14.set("category", "organization_management");
  try {
    app.save(record14);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record15 = new Record(collection);
    record15.id = "5sronv41id3yreg";
    record15.set("name", "organization_management_delete");
    record15.set("resource", "organization_management");
    record15.set("action", "delete");
    record15.set("category", "organization_management");
  try {
    app.save(record15);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record16 = new Record(collection);
    record16.id = "lsv5t37g4kj2jry";
    record16.set("name", "role_management_create");
    record16.set("resource", "role_management");
    record16.set("action", "create");
    record16.set("category", "role_management");
  try {
    app.save(record16);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record17 = new Record(collection);
    record17.id = "epblkt0qjk96cd9";
    record17.set("name", "role_management_read");
    record17.set("resource", "role_management");
    record17.set("action", "read");
    record17.set("category", "role_management");
  try {
    app.save(record17);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record18 = new Record(collection);
    record18.id = "t8213a575v3xl6n";
    record18.set("name", "role_management_update");
    record18.set("resource", "role_management");
    record18.set("action", "update");
    record18.set("category", "role_management");
  try {
    app.save(record18);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record19 = new Record(collection);
    record19.id = "t744vachiaao1eb";
    record19.set("name", "role_management_delete");
    record19.set("resource", "role_management");
    record19.set("action", "delete");
    record19.set("category", "role_management");
  try {
    app.save(record19);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record20 = new Record(collection);
    record20.id = "ezggts5td0f012h";
    record20.set("name", "payment_management_read");
    record20.set("resource", "payment_management");
    record20.set("action", "read");
    record20.set("category", "payment_management");
  try {
    app.save(record20);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record21 = new Record(collection);
    record21.id = "hlvp4t537zdupcb";
    record21.set("name", "payment_management_update");
    record21.set("resource", "payment_management");
    record21.set("action", "update");
    record21.set("category", "payment_management");
  try {
    app.save(record21);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record22 = new Record(collection);
    record22.id = "ru01qs1hdn8b1dd";
    record22.set("name", "report_management_read");
    record22.set("resource", "report_management");
    record22.set("action", "read");
    record22.set("category", "report_management");
  try {
    app.save(record22);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["ru01qs1hdn8b1dd", "hlvp4t537zdupcb", "ezggts5td0f012h", "t744vachiaao1eb", "t8213a575v3xl6n", "epblkt0qjk96cd9", "lsv5t37g4kj2jry", "5sronv41id3yreg", "n4brcpj80y8bcrt", "u1f80jzx47ion1b", "56v567vj7w7xsqb", "expu4nvsezg7by0", "1ugd2kcsej05s4l", "km9hinsmro69veu", "rp9d48qa2rf7dn0", "3z9f5hpsce9j750", "il08r7wpmrr70ld", "c5h2fe8nzw3cq57", "ic8rh1desodsgym", "gfvyzzadnx3sjxo", "zl4se5uwc1aljdg", "gjse7gkmpnhphrn", "ti8vu2ljse5gikd"];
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
