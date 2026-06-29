/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("subscription_plans");

  const existing = collection.fields.getByName("plan_type");
  if (existing) {
    if (existing.type === "select") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("plan_type"); // exists with wrong type, remove first
  }

  collection.fields.add(new SelectField({
    name: "plan_type",
    required: true,
    values: ["free", "basic", "premium", "pro", "lifetime"]
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("subscription_plans");
    collection.fields.removeByName("plan_type");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
