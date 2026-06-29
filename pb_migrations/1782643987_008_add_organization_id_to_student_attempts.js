/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const pbc_4666134694Collection = app.findCollectionByNameOrId("pbc_4666134694");
  const collection = app.findCollectionByNameOrId("student_attempts");

  const existing = collection.fields.getByName("organization_id");
  if (existing) {
    if (existing.type === "relation") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("organization_id"); // exists with wrong type, remove first
  }

  collection.fields.add(new RelationField({
    name: "organization_id",
    required: true,
    collectionId: pbc_4666134694Collection.id
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("student_attempts");
    collection.fields.removeByName("organization_id");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})
