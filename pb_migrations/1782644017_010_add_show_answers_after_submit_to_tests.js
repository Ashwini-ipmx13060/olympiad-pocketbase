/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("tests");

  const existing = collection.fields.getByName("show_answers_after_submit");
  if (existing) {
    if (existing.type === "bool") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("show_answers_after_submit"); // exists with wrong type, remove first
  }

  collection.fields.add(new BoolField({
    name: "show_answers_after_submit",
    required: false
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("tests");
    collection.fields.removeByName("show_answers_after_submit");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
