/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("permissions");

  const record0 = new Record(collection);
    record0.id = "7aa85psgn6lusa7";
    record0.set("name", "users.create");
    record0.set("description", "Create new users");
    record0.set("resource", "users");
    record0.set("action", "create");
    record0.set("category", "users");
    record0.set("is_system_permission", true);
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
    record1.id = "fjdxg9trepea0hd";
    record1.set("name", "users.read");
    record1.set("description", "Read user information");
    record1.set("resource", "users");
    record1.set("action", "read");
    record1.set("category", "users");
    record1.set("is_system_permission", true);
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
    record2.id = "to5sdplbxpkabfn";
    record2.set("name", "users.update");
    record2.set("description", "Update user information");
    record2.set("resource", "users");
    record2.set("action", "update");
    record2.set("category", "users");
    record2.set("is_system_permission", true);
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
    record3.id = "uzu8btwmyoqftw2";
    record3.set("name", "users.delete");
    record3.set("description", "Delete users");
    record3.set("resource", "users");
    record3.set("action", "delete");
    record3.set("category", "users");
    record3.set("is_system_permission", true);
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
    record4.id = "j2oz3xpl3egap3e";
    record4.set("name", "users.list");
    record4.set("description", "List all users");
    record4.set("resource", "users");
    record4.set("action", "list");
    record4.set("category", "users");
    record4.set("is_system_permission", true);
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
    record5.id = "cxv164tx6mh770r";
    record5.set("name", "users.assign_role");
    record5.set("description", "Assign roles to users");
    record5.set("resource", "users");
    record5.set("action", "assign_role");
    record5.set("category", "users");
    record5.set("is_system_permission", true);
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
    record6.id = "e6wfrq2escqw2zm";
    record6.set("name", "users.change_password");
    record6.set("description", "Change user passwords");
    record6.set("resource", "users");
    record6.set("action", "change_password");
    record6.set("category", "users");
    record6.set("is_system_permission", true);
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
    record7.id = "dwtyy9pkhdxf3xn";
    record7.set("name", "tests.create");
    record7.set("description", "Create new tests");
    record7.set("resource", "tests");
    record7.set("action", "create");
    record7.set("category", "tests");
    record7.set("is_system_permission", true);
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
    record8.id = "gpbjyjfsysh5xvs";
    record8.set("name", "tests.read");
    record8.set("description", "Read test information");
    record8.set("resource", "tests");
    record8.set("action", "read");
    record8.set("category", "tests");
    record8.set("is_system_permission", true);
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
    record9.id = "rw5rzlqkhnryxh4";
    record9.set("name", "tests.update");
    record9.set("description", "Update test information");
    record9.set("resource", "tests");
    record9.set("action", "update");
    record9.set("category", "tests");
    record9.set("is_system_permission", true);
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
    record10.id = "7vl61dsiczm49o9";
    record10.set("name", "tests.delete");
    record10.set("description", "Delete tests");
    record10.set("resource", "tests");
    record10.set("action", "delete");
    record10.set("category", "tests");
    record10.set("is_system_permission", true);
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
    record11.id = "8u3k3n93ph6ftru";
    record11.set("name", "tests.list");
    record11.set("description", "List all tests");
    record11.set("resource", "tests");
    record11.set("action", "list");
    record11.set("category", "tests");
    record11.set("is_system_permission", true);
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
    record12.id = "erbbhbizbde411m";
    record12.set("name", "tests.publish");
    record12.set("description", "Publish tests");
    record12.set("resource", "tests");
    record12.set("action", "publish");
    record12.set("category", "tests");
    record12.set("is_system_permission", true);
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
    record13.id = "4fcvt5n6h6w5qp1";
    record13.set("name", "tests.schedule");
    record13.set("description", "Schedule tests");
    record13.set("resource", "tests");
    record13.set("action", "schedule");
    record13.set("category", "tests");
    record13.set("is_system_permission", true);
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
    record14.id = "10ru2jiyqau843h";
    record14.set("name", "tests.view_results");
    record14.set("description", "View test results");
    record14.set("resource", "tests");
    record14.set("action", "view_results");
    record14.set("category", "tests");
    record14.set("is_system_permission", true);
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
    record15.id = "ciu3lfjb4bjputd";
    record15.set("name", "questions.create");
    record15.set("description", "Create new questions");
    record15.set("resource", "questions");
    record15.set("action", "create");
    record15.set("category", "questions");
    record15.set("is_system_permission", true);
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
    record16.id = "s69idtevx1o1ey1";
    record16.set("name", "questions.read");
    record16.set("description", "Read question information");
    record16.set("resource", "questions");
    record16.set("action", "read");
    record16.set("category", "questions");
    record16.set("is_system_permission", true);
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
    record17.id = "75x1tjk0ya30a4l";
    record17.set("name", "questions.update");
    record17.set("description", "Update question information");
    record17.set("resource", "questions");
    record17.set("action", "update");
    record17.set("category", "questions");
    record17.set("is_system_permission", true);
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
    record18.id = "zmvs71p0s1xm6oy";
    record18.set("name", "questions.delete");
    record18.set("description", "Delete questions");
    record18.set("resource", "questions");
    record18.set("action", "delete");
    record18.set("category", "questions");
    record18.set("is_system_permission", true);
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
    record19.id = "6fh5un3f40nvnnz";
    record19.set("name", "questions.list");
    record19.set("description", "List all questions");
    record19.set("resource", "questions");
    record19.set("action", "list");
    record19.set("category", "questions");
    record19.set("is_system_permission", true);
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
    record20.id = "yyp98vbqwes83kh";
    record20.set("name", "questions.bulk_upload");
    record20.set("description", "Bulk upload questions");
    record20.set("resource", "questions");
    record20.set("action", "bulk_upload");
    record20.set("category", "questions");
    record20.set("is_system_permission", true);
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
    record21.id = "b6b2pbtpllxjxkq";
    record21.set("name", "questions.export");
    record21.set("description", "Export questions");
    record21.set("resource", "questions");
    record21.set("action", "export");
    record21.set("category", "questions");
    record21.set("is_system_permission", true);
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
    record22.id = "gtd98wfjgudi4s3";
    record22.set("name", "reports.view");
    record22.set("description", "View reports");
    record22.set("resource", "reports");
    record22.set("action", "view");
    record22.set("category", "reports");
    record22.set("is_system_permission", true);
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
    record23.id = "z9pmv6fm76hxrv4";
    record23.set("name", "reports.create");
    record23.set("description", "Create reports");
    record23.set("resource", "reports");
    record23.set("action", "create");
    record23.set("category", "reports");
    record23.set("is_system_permission", true);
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
    record24.id = "qop8xsqlrvxm9do";
    record24.set("name", "reports.export");
    record24.set("description", "Export reports");
    record24.set("resource", "reports");
    record24.set("action", "export");
    record24.set("category", "reports");
    record24.set("is_system_permission", true);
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
    record25.id = "60gd2xg7itsvhzm";
    record25.set("name", "analytics.view");
    record25.set("description", "View analytics");
    record25.set("resource", "analytics");
    record25.set("action", "view");
    record25.set("category", "reports");
    record25.set("is_system_permission", true);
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
    record26.id = "gt7a6d906hi9wvw";
    record26.set("name", "analytics.export");
    record26.set("description", "Export analytics");
    record26.set("resource", "analytics");
    record26.set("action", "export");
    record26.set("category", "reports");
    record26.set("is_system_permission", true);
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
    record27.id = "lndizdq1msdbpjh";
    record27.set("name", "organization.read");
    record27.set("description", "Read organization information");
    record27.set("resource", "organization");
    record27.set("action", "read");
    record27.set("category", "organization");
    record27.set("is_system_permission", true);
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
    record28.id = "dow95m8sq1o05sa";
    record28.set("name", "organization.update");
    record28.set("description", "Update organization information");
    record28.set("resource", "organization");
    record28.set("action", "update");
    record28.set("category", "organization");
    record28.set("is_system_permission", true);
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
    record29.id = "qbjy5cx0a68icn2";
    record29.set("name", "organization.manage_members");
    record29.set("description", "Manage organization members");
    record29.set("resource", "organization");
    record29.set("action", "manage_members");
    record29.set("category", "organization");
    record29.set("is_system_permission", true);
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
    record30.id = "9j7w8ib0aksu3uz";
    record30.set("name", "organization.manage_roles");
    record30.set("description", "Manage organization roles");
    record30.set("resource", "organization");
    record30.set("action", "manage_roles");
    record30.set("category", "organization");
    record30.set("is_system_permission", true);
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
    record31.id = "qez78za7y0iut9e";
    record31.set("name", "organization.view_audit_log");
    record31.set("description", "View organization audit logs");
    record31.set("resource", "organization");
    record31.set("action", "view_audit_log");
    record31.set("category", "organization");
    record31.set("is_system_permission", true);
  try {
    app.save(record31);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record32 = new Record(collection);
    record32.id = "sso4umylcl5axil";
    record32.set("name", "system.manage_permissions");
    record32.set("description", "Manage system permissions");
    record32.set("resource", "system");
    record32.set("action", "manage_permissions");
    record32.set("category", "system");
    record32.set("is_system_permission", true);
  try {
    app.save(record32);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record33 = new Record(collection);
    record33.id = "e8gzcm7ttgt88t6";
    record33.set("name", "system.manage_roles");
    record33.set("description", "Manage system roles");
    record33.set("resource", "system");
    record33.set("action", "manage_roles");
    record33.set("category", "system");
    record33.set("is_system_permission", true);
  try {
    app.save(record33);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record34 = new Record(collection);
    record34.id = "nx6ihx0v1yeg3et";
    record34.set("name", "system.view_logs");
    record34.set("description", "View system logs");
    record34.set("resource", "system");
    record34.set("action", "view_logs");
    record34.set("category", "system");
    record34.set("is_system_permission", true);
  try {
    app.save(record34);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record35 = new Record(collection);
    record35.id = "v9eu1ousdejvoen";
    record35.set("name", "system.manage_settings");
    record35.set("description", "Manage system settings");
    record35.set("resource", "system");
    record35.set("action", "manage_settings");
    record35.set("category", "system");
    record35.set("is_system_permission", true);
  try {
    app.save(record35);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["v9eu1ousdejvoen", "nx6ihx0v1yeg3et", "e8gzcm7ttgt88t6", "sso4umylcl5axil", "qez78za7y0iut9e", "9j7w8ib0aksu3uz", "qbjy5cx0a68icn2", "dow95m8sq1o05sa", "lndizdq1msdbpjh", "gt7a6d906hi9wvw", "60gd2xg7itsvhzm", "qop8xsqlrvxm9do", "z9pmv6fm76hxrv4", "gtd98wfjgudi4s3", "b6b2pbtpllxjxkq", "yyp98vbqwes83kh", "6fh5un3f40nvnnz", "zmvs71p0s1xm6oy", "75x1tjk0ya30a4l", "s69idtevx1o1ey1", "ciu3lfjb4bjputd", "10ru2jiyqau843h", "4fcvt5n6h6w5qp1", "erbbhbizbde411m", "8u3k3n93ph6ftru", "7vl61dsiczm49o9", "rw5rzlqkhnryxh4", "gpbjyjfsysh5xvs", "dwtyy9pkhdxf3xn", "e6wfrq2escqw2zm", "cxv164tx6mh770r", "j2oz3xpl3egap3e", "uzu8btwmyoqftw2", "to5sdplbxpkabfn", "fjdxg9trepea0hd", "7aa85psgn6lusa7"];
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
