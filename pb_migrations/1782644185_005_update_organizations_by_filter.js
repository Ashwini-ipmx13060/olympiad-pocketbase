/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  let records;
  try {
    records = app.findRecordsByFilter("organizations", "slug='system'");
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("No records found, skipping");
      return;
    }
    throw e;
  }
  
  for (const record of records) {
    const record_created_byLookup = app.findFirstRecordByFilter("users", "email='admin@olympiad.test'");
    if (!record_created_byLookup) { throw new Error("Lookup failed for created_by: no record in 'users' matching \"email='admin@olympiad.test'\""); }
    record.set("created_by", record_created_byLookup.id);
    try {
      app.save(record);
    } catch (e) {
      if (e.message.includes("Value must be unique")) {
        console.log("Record with unique value already exists, skipping");
      } else {
        throw e;
      }
    }
  }
}, (app) => {
  // Rollback: original values not stored, manual restore needed
})
