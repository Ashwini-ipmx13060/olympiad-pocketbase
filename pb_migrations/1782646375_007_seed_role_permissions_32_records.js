/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("role_permissions");

  const record0 = new Record(collection);
    record0.id = "k2hhaf4ribi67lr";
    const record0_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record0_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record0.set("role_id", record0_role_idLookup.id);
    const record0_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.create'");
    if (!record0_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.create'\""); }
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
    record1.id = "acgn5j8r99gmgkb";
    const record1_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record1_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record1.set("role_id", record1_role_idLookup.id);
    const record1_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.read'");
    if (!record1_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.read'\""); }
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
    record2.id = "c4r947fs6v3dg5f";
    const record2_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record2_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record2.set("role_id", record2_role_idLookup.id);
    const record2_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.update'");
    if (!record2_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.update'\""); }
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
    record3.id = "8lmskxuu90f69ox";
    const record3_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record3_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record3.set("role_id", record3_role_idLookup.id);
    const record3_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.delete'");
    if (!record3_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.delete'\""); }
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
    record4.id = "udnjj0ngcmhhu53";
    const record4_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record4_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record4.set("role_id", record4_role_idLookup.id);
    const record4_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.list'");
    if (!record4_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.list'\""); }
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
    record5.id = "eowyf1miueffta7";
    const record5_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record5_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record5.set("role_id", record5_role_idLookup.id);
    const record5_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.assign_role'");
    if (!record5_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.assign_role'\""); }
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
    record6.id = "g0uipecpl31ayhy";
    const record6_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record6_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record6.set("role_id", record6_role_idLookup.id);
    const record6_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='users.change_password'");
    if (!record6_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='users.change_password'\""); }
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
    record7.id = "hanwz3l12h94kh8";
    const record7_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record7_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record7.set("role_id", record7_role_idLookup.id);
    const record7_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.create'");
    if (!record7_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.create'\""); }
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
    record8.id = "dwpexpljbs4pmks";
    const record8_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record8_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record8.set("role_id", record8_role_idLookup.id);
    const record8_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.read'");
    if (!record8_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.read'\""); }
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
    record9.id = "cjqv59lqzlm0jy4";
    const record9_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record9_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record9.set("role_id", record9_role_idLookup.id);
    const record9_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.update'");
    if (!record9_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.update'\""); }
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
    record10.id = "7xoikhakyoqy9lu";
    const record10_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record10_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record10.set("role_id", record10_role_idLookup.id);
    const record10_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.delete'");
    if (!record10_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.delete'\""); }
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
    record11.id = "1r4junetnuuxlbv";
    const record11_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record11_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record11.set("role_id", record11_role_idLookup.id);
    const record11_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.list'");
    if (!record11_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.list'\""); }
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
    record12.id = "v6063yq8sc1wf7o";
    const record12_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record12_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record12.set("role_id", record12_role_idLookup.id);
    const record12_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.publish'");
    if (!record12_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.publish'\""); }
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
    record13.id = "6dm7j0lmcpghvj6";
    const record13_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record13_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record13.set("role_id", record13_role_idLookup.id);
    const record13_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.schedule'");
    if (!record13_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.schedule'\""); }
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
    record14.id = "ci4joqagkvkhe0b";
    const record14_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record14_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record14.set("role_id", record14_role_idLookup.id);
    const record14_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='tests.view_results'");
    if (!record14_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='tests.view_results'\""); }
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
    record15.id = "ebe821kw3t3phj5";
    const record15_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record15_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record15.set("role_id", record15_role_idLookup.id);
    const record15_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.create'");
    if (!record15_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.create'\""); }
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
    record16.id = "stmsj49h413ilqp";
    const record16_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record16_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record16.set("role_id", record16_role_idLookup.id);
    const record16_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.read'");
    if (!record16_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.read'\""); }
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
    record17.id = "hsc7cp76fjlfnew";
    const record17_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record17_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record17.set("role_id", record17_role_idLookup.id);
    const record17_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.update'");
    if (!record17_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.update'\""); }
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
    record18.id = "0ay94fbh585ghbm";
    const record18_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record18_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record18.set("role_id", record18_role_idLookup.id);
    const record18_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.delete'");
    if (!record18_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.delete'\""); }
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
    record19.id = "q6jh450bo2xcg69";
    const record19_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record19_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record19.set("role_id", record19_role_idLookup.id);
    const record19_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.list'");
    if (!record19_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.list'\""); }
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
    record20.id = "x4dxgldzezgdcws";
    const record20_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record20_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record20.set("role_id", record20_role_idLookup.id);
    const record20_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.bulk_upload'");
    if (!record20_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.bulk_upload'\""); }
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
    record21.id = "noi8nodftn10qn8";
    const record21_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record21_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record21.set("role_id", record21_role_idLookup.id);
    const record21_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='questions.export'");
    if (!record21_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='questions.export'\""); }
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
    record22.id = "hibttqp2uhff4qk";
    const record22_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record22_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record22.set("role_id", record22_role_idLookup.id);
    const record22_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='reports.view'");
    if (!record22_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='reports.view'\""); }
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

  const record23 = new Record(collection);
    record23.id = "osbzxv23enxixre";
    const record23_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record23_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record23.set("role_id", record23_role_idLookup.id);
    const record23_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='reports.create'");
    if (!record23_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='reports.create'\""); }
    record23.set("permission_id", record23_permission_idLookup.id);
  try {
    app.save(record23);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record24 = new Record(collection);
    record24.id = "3gx269hgez75grp";
    const record24_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record24_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record24.set("role_id", record24_role_idLookup.id);
    const record24_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='reports.export'");
    if (!record24_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='reports.export'\""); }
    record24.set("permission_id", record24_permission_idLookup.id);
  try {
    app.save(record24);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record25 = new Record(collection);
    record25.id = "9eoutixeuh69v91";
    const record25_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record25_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record25.set("role_id", record25_role_idLookup.id);
    const record25_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='analytics.view'");
    if (!record25_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='analytics.view'\""); }
    record25.set("permission_id", record25_permission_idLookup.id);
  try {
    app.save(record25);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record26 = new Record(collection);
    record26.id = "ky5t15dzfl2dpkn";
    const record26_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record26_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record26.set("role_id", record26_role_idLookup.id);
    const record26_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='analytics.export'");
    if (!record26_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='analytics.export'\""); }
    record26.set("permission_id", record26_permission_idLookup.id);
  try {
    app.save(record26);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record27 = new Record(collection);
    record27.id = "1s2cvghgmemd2n0";
    const record27_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record27_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record27.set("role_id", record27_role_idLookup.id);
    const record27_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization.read'");
    if (!record27_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization.read'\""); }
    record27.set("permission_id", record27_permission_idLookup.id);
  try {
    app.save(record27);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record28 = new Record(collection);
    record28.id = "0rslhlg8utdkqo7";
    const record28_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record28_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record28.set("role_id", record28_role_idLookup.id);
    const record28_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization.update'");
    if (!record28_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization.update'\""); }
    record28.set("permission_id", record28_permission_idLookup.id);
  try {
    app.save(record28);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record29 = new Record(collection);
    record29.id = "q3tulrtzk5udxsq";
    const record29_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record29_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record29.set("role_id", record29_role_idLookup.id);
    const record29_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization.manage_members'");
    if (!record29_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization.manage_members'\""); }
    record29.set("permission_id", record29_permission_idLookup.id);
  try {
    app.save(record29);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record30 = new Record(collection);
    record30.id = "gngwmv33rqxaxq7";
    const record30_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record30_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record30.set("role_id", record30_role_idLookup.id);
    const record30_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization.manage_roles'");
    if (!record30_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization.manage_roles'\""); }
    record30.set("permission_id", record30_permission_idLookup.id);
  try {
    app.save(record30);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record31 = new Record(collection);
    record31.id = "kceib43epng8yge";
    const record31_role_idLookup = app.findFirstRecordByFilter("roles", "name='Admin'");
    if (!record31_role_idLookup) { throw new Error("Lookup failed for role_id: no record in 'roles' matching \"name='Admin'\""); }
    record31.set("role_id", record31_role_idLookup.id);
    const record31_permission_idLookup = app.findFirstRecordByFilter("permissions", "name='organization.view_audit_log'");
    if (!record31_permission_idLookup) { throw new Error("Lookup failed for permission_id: no record in 'permissions' matching \"name='organization.view_audit_log'\""); }
    record31.set("permission_id", record31_permission_idLookup.id);
  try {
    app.save(record31);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["kceib43epng8yge", "gngwmv33rqxaxq7", "q3tulrtzk5udxsq", "0rslhlg8utdkqo7", "1s2cvghgmemd2n0", "ky5t15dzfl2dpkn", "9eoutixeuh69v91", "3gx269hgez75grp", "osbzxv23enxixre", "hibttqp2uhff4qk", "noi8nodftn10qn8", "x4dxgldzezgdcws", "q6jh450bo2xcg69", "0ay94fbh585ghbm", "hsc7cp76fjlfnew", "stmsj49h413ilqp", "ebe821kw3t3phj5", "ci4joqagkvkhe0b", "6dm7j0lmcpghvj6", "v6063yq8sc1wf7o", "1r4junetnuuxlbv", "7xoikhakyoqy9lu", "cjqv59lqzlm0jy4", "dwpexpljbs4pmks", "hanwz3l12h94kh8", "g0uipecpl31ayhy", "eowyf1miueffta7", "udnjj0ngcmhhu53", "8lmskxuu90f69ox", "c4r947fs6v3dg5f", "acgn5j8r99gmgkb", "k2hhaf4ribi67lr"];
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
