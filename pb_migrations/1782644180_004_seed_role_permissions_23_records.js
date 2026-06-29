/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("role_permissions");

  const record0 = new Record(collection);
    record0.id = "u9jmfup2gixv85n";
    const record0_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record0_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record0.set("role_id", record0_role_idLookup.id);
    const record0_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='user_management_create'");
    if (!record0_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='user_management_create'\""); }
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
    record1.id = "1jrmpwdx5t9oltn";
    const record1_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record1_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record1.set("role_id", record1_role_idLookup.id);
    const record1_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='user_management_read'");
    if (!record1_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='user_management_read'\""); }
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
    record2.id = "2dibdlgjtag7zxg";
    const record2_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record2_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record2.set("role_id", record2_role_idLookup.id);
    const record2_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='user_management_update'");
    if (!record2_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='user_management_update'\""); }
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
    record3.id = "ifhk7ztklhky72f";
    const record3_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record3_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record3.set("role_id", record3_role_idLookup.id);
    const record3_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='user_management_delete'");
    if (!record3_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='user_management_delete'\""); }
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
    record4.id = "1dqmsndeycrmk1r";
    const record4_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record4_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record4.set("role_id", record4_role_idLookup.id);
    const record4_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='question_management_create'");
    if (!record4_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='question_management_create'\""); }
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
    record5.id = "ewxrfqolwfdytm4";
    const record5_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record5_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record5.set("role_id", record5_role_idLookup.id);
    const record5_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='question_management_read'");
    if (!record5_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='question_management_read'\""); }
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
    record6.id = "1whhu2gd1w71lc0";
    const record6_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record6_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record6.set("role_id", record6_role_idLookup.id);
    const record6_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='question_management_update'");
    if (!record6_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='question_management_update'\""); }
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
    record7.id = "bfy9uymnkpzf341";
    const record7_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record7_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record7.set("role_id", record7_role_idLookup.id);
    const record7_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='question_management_delete'");
    if (!record7_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='question_management_delete'\""); }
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
    record8.id = "x5jc3wx09qwf610";
    const record8_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record8_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record8.set("role_id", record8_role_idLookup.id);
    const record8_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='test_management_create'");
    if (!record8_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='test_management_create'\""); }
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
    record9.id = "l6x6rtxc584eqgi";
    const record9_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record9_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record9.set("role_id", record9_role_idLookup.id);
    const record9_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='test_management_read'");
    if (!record9_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='test_management_read'\""); }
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
    record10.id = "qrgonnm5mi8i7bi";
    const record10_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record10_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record10.set("role_id", record10_role_idLookup.id);
    const record10_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='test_management_update'");
    if (!record10_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='test_management_update'\""); }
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
    record11.id = "45e76w1v2epx3ps";
    const record11_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record11_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record11.set("role_id", record11_role_idLookup.id);
    const record11_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='test_management_delete'");
    if (!record11_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='test_management_delete'\""); }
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
    record12.id = "d2jgb8o1kkofgmm";
    const record12_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record12_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record12.set("role_id", record12_role_idLookup.id);
    const record12_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization_management_create'");
    if (!record12_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization_management_create'\""); }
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
    record13.id = "g7sz9b2rjj2gogw";
    const record13_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record13_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record13.set("role_id", record13_role_idLookup.id);
    const record13_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization_management_read'");
    if (!record13_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization_management_read'\""); }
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
    record14.id = "rdxk81qcu8q5vtd";
    const record14_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record14_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record14.set("role_id", record14_role_idLookup.id);
    const record14_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization_management_update'");
    if (!record14_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization_management_update'\""); }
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
    record15.id = "szl47ym1l8emghx";
    const record15_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record15_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record15.set("role_id", record15_role_idLookup.id);
    const record15_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization_management_delete'");
    if (!record15_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization_management_delete'\""); }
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

  const record16 = new Record(collection);
    record16.id = "p70sc79a4j6m4uj";
    const record16_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record16_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record16.set("role_id", record16_role_idLookup.id);
    const record16_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='role_management_create'");
    if (!record16_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='role_management_create'\""); }
    record16.set("permission_id", record16_permission_idLookup.id);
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
    record17.id = "6z1vc7fqdtb0rfw";
    const record17_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record17_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record17.set("role_id", record17_role_idLookup.id);
    const record17_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='role_management_read'");
    if (!record17_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='role_management_read'\""); }
    record17.set("permission_id", record17_permission_idLookup.id);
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
    record18.id = "21px2ipv3gtb6ny";
    const record18_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record18_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record18.set("role_id", record18_role_idLookup.id);
    const record18_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='role_management_update'");
    if (!record18_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='role_management_update'\""); }
    record18.set("permission_id", record18_permission_idLookup.id);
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
    record19.id = "sqhyai3bqm4g1qt";
    const record19_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record19_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record19.set("role_id", record19_role_idLookup.id);
    const record19_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='role_management_delete'");
    if (!record19_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='role_management_delete'\""); }
    record19.set("permission_id", record19_permission_idLookup.id);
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
    record20.id = "lw5xabidsb21dof";
    const record20_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record20_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record20.set("role_id", record20_role_idLookup.id);
    const record20_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='payment_management_read'");
    if (!record20_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='payment_management_read'\""); }
    record20.set("permission_id", record20_permission_idLookup.id);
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
    record21.id = "8x3mp7ytmk2iign";
    const record21_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record21_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record21.set("role_id", record21_role_idLookup.id);
    const record21_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='payment_management_update'");
    if (!record21_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='payment_management_update'\""); }
    record21.set("permission_id", record21_permission_idLookup.id);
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
    record22.id = "rc95ojxovs62pkl";
    const record22_role_idLookup = app.findFirstRecordByFilter("roles", "name='Super Admin'");
    if (!record22_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Super Admin'\""); }
    record22.set("role_id", record22_role_idLookup.id);
    const record22_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='report_management_read'");
    if (!record22_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='report_management_read'\""); }
    record22.set("permission_id", record22_permission_idLookup.id);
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
  const seededRecordIds = ["rc95ojxovs62pkl", "8x3mp7ytmk2iign", "lw5xabidsb21dof", "sqhyai3bqm4g1qt", "21px2ipv3gtb6ny", "6z1vc7fqdtb0rfw", "p70sc79a4j6m4uj", "szl47ym1l8emghx", "rdxk81qcu8q5vtd", "g7sz9b2rjj2gogw", "d2jgb8o1kkofgmm", "45e76w1v2epx3ps", "qrgonnm5mi8i7bi", "l6x6rtxc584eqgi", "x5jc3wx09qwf610", "bfy9uymnkpzf341", "1whhu2gd1w71lc0", "ewxrfqolwfdytm4", "1dqmsndeycrmk1r", "ifhk7ztklhky72f", "2dibdlgjtag7zxg", "1jrmpwdx5t9oltn", "u9jmfup2gixv85n"];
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
