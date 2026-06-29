/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("organizations");

  const record0 = new Record(collection);
    record0.id = "rpo39nqw23scejg";
    record0.set("name", "System");
    record0.set("slug", "system");
    record0.set("is_active", true);
    record0.set("subscription_status", "active");
    record0.set("created_by", null);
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
  const seededRecordIds = ["rpo39nqw23scejg"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("organizations", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
