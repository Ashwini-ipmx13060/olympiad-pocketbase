/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("role_permissions");

  const record0 = new Record(collection);
    record0.id = "wuf93atwzgvcyfa";
    const record0_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record0_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record0.set("role_id", record0_role_idLookup.id);
    const record0_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.create'");
    if (!record0_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.create'\""); }
    record0.set("permission_id", record0_permission_idLookup.id);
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
    record1.id = "4kmzmj4e77tcnra";
    const record1_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record1_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record1.set("role_id", record1_role_idLookup.id);
    const record1_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.read'");
    if (!record1_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.read'\""); }
    record1.set("permission_id", record1_permission_idLookup.id);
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
    record2.id = "qtms667zsqjvqjm";
    const record2_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record2_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record2.set("role_id", record2_role_idLookup.id);
    const record2_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.update'");
    if (!record2_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.update'\""); }
    record2.set("permission_id", record2_permission_idLookup.id);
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
    record3.id = "o0de1tx5xyvw8a9";
    const record3_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record3_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record3.set("role_id", record3_role_idLookup.id);
    const record3_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.delete'");
    if (!record3_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.delete'\""); }
    record3.set("permission_id", record3_permission_idLookup.id);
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
    record4.id = "ehy07gxiz2fv40h";
    const record4_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record4_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record4.set("role_id", record4_role_idLookup.id);
    const record4_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.list'");
    if (!record4_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.list'\""); }
    record4.set("permission_id", record4_permission_idLookup.id);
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
    record5.id = "zj9p76ik4645ect";
    const record5_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record5_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record5.set("role_id", record5_role_idLookup.id);
    const record5_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.publish'");
    if (!record5_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.publish'\""); }
    record5.set("permission_id", record5_permission_idLookup.id);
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
    record6.id = "0552qkoq7n6b7ga";
    const record6_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record6_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record6.set("role_id", record6_role_idLookup.id);
    const record6_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.schedule'");
    if (!record6_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.schedule'\""); }
    record6.set("permission_id", record6_permission_idLookup.id);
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
    record7.id = "5fepr5c58pu8fom";
    const record7_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record7_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record7.set("role_id", record7_role_idLookup.id);
    const record7_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.create'");
    if (!record7_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.create'\""); }
    record7.set("permission_id", record7_permission_idLookup.id);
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
    record8.id = "jgs6q0suckjkwlo";
    const record8_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record8_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record8.set("role_id", record8_role_idLookup.id);
    const record8_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.read'");
    if (!record8_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.read'\""); }
    record8.set("permission_id", record8_permission_idLookup.id);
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
    record9.id = "ni7hqm65es595pj";
    const record9_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record9_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record9.set("role_id", record9_role_idLookup.id);
    const record9_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.update'");
    if (!record9_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.update'\""); }
    record9.set("permission_id", record9_permission_idLookup.id);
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
    record10.id = "tfrm17l3tm06vgf";
    const record10_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record10_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record10.set("role_id", record10_role_idLookup.id);
    const record10_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.delete'");
    if (!record10_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.delete'\""); }
    record10.set("permission_id", record10_permission_idLookup.id);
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
    record11.id = "tcrtbtckm8ojcwc";
    const record11_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record11_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record11.set("role_id", record11_role_idLookup.id);
    const record11_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.list'");
    if (!record11_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.list'\""); }
    record11.set("permission_id", record11_permission_idLookup.id);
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
    record12.id = "dph7r5l5m5iilwm";
    const record12_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record12_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record12.set("role_id", record12_role_idLookup.id);
    const record12_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.bulk_upload'");
    if (!record12_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.bulk_upload'\""); }
    record12.set("permission_id", record12_permission_idLookup.id);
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
    record13.id = "bfi5ad6obitmyez";
    const record13_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record13_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record13.set("role_id", record13_role_idLookup.id);
    const record13_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='reports.view'");
    if (!record13_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='reports.view'\""); }
    record13.set("permission_id", record13_permission_idLookup.id);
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
    record14.id = "3mb1s3gflq033bj";
    const record14_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record14_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record14.set("role_id", record14_role_idLookup.id);
    const record14_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='analytics.view'");
    if (!record14_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='analytics.view'\""); }
    record14.set("permission_id", record14_permission_idLookup.id);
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
    record15.id = "c8r0s6xykj9u5ok";
    const record15_role_idLookup = app.findFirstRecordByFilter("roles", "name='Teacher'");
    if (!record15_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Teacher'\""); }
    record15.set("role_id", record15_role_idLookup.id);
    const record15_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.view_results'");
    if (!record15_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.view_results'\""); }
    record15.set("permission_id", record15_permission_idLookup.id);
  try {
    app.save(record15);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["c8r0s6xykj9u5ok", "3mb1s3gflq033bj", "bfi5ad6obitmyez", "dph7r5l5m5iilwm", "tcrtbtckm8ojcwc", "tfrm17l3tm06vgf", "ni7hqm65es595pj", "jgs6q0suckjkwlo", "5fepr5c58pu8fom", "0552qkoq7n6b7ga", "zj9p76ik4645ect", "ehy07gxiz2fv40h", "o0de1tx5xyvw8a9", "qtms667zsqjvqjm", "4kmzmj4e77tcnra", "wuf93atwzgvcyfa"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("role_permissions", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
