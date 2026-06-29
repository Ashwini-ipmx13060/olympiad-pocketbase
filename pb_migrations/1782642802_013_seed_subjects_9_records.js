/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("subjects");

  const record0 = new Record(collection);
    record0.id = "slcnmopmm4zdp2a";
    record0.set("name", "Mathematics");
    record0.set("description", "Algebra, Geometry, Trigonometry, Calculus");
    record0.set("icon", "\ud83d\udcd0");
    record0.set("color", "#FF6B6B");
    record0.set("display_order", 1);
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
    record1.id = "fse7sae2kzjtw72";
    record1.set("name", "Science");
    record1.set("description", "General Science covering Physics, Chemistry, and Biology basics");
    record1.set("icon", "\ud83d\udd2c");
    record1.set("color", "#4ECDC4");
    record1.set("display_order", 2);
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
    record2.id = "fnv99nsyih8fvla";
    record2.set("name", "Physics");
    record2.set("description", "Mechanics, Thermodynamics, Optics, Electricity and Magnetism");
    record2.set("icon", "\u269b\ufe0f");
    record2.set("color", "#45B7D1");
    record2.set("display_order", 3);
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
    record3.id = "2veq54cnwrqcxmq";
    record3.set("name", "Chemistry");
    record3.set("description", "Organic, Inorganic, and Physical Chemistry");
    record3.set("icon", "\ud83e\uddea");
    record3.set("color", "#96CEB4");
    record3.set("display_order", 4);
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
    record4.id = "rgv4ylexpvntipo";
    record4.set("name", "Biology");
    record4.set("description", "Botany, Zoology, Genetics, and Human Physiology");
    record4.set("icon", "\ud83e\uddec");
    record4.set("color", "#FFEAA7");
    record4.set("display_order", 5);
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
    record5.id = "w9my5miwwqmjyva";
    record5.set("name", "Mental Ability");
    record5.set("description", "Logical Reasoning, Analytical Ability, Pattern Recognition");
    record5.set("icon", "\ud83e\udde0");
    record5.set("color", "#DDA15E");
    record5.set("display_order", 6);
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
    record6.id = "r0w13r3vmyuw8fd";
    record6.set("name", "English");
    record6.set("description", "Grammar, Vocabulary, Reading Comprehension, Writing");
    record6.set("icon", "\ud83d\udcda");
    record6.set("color", "#BC6C25");
    record6.set("display_order", 7);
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
    record7.id = "7s0kwi3t99iow32";
    record7.set("name", "Computer Science");
    record7.set("description", "Programming, Data Structures, Algorithms, Web Development");
    record7.set("icon", "\ud83d\udcbb");
    record7.set("color", "#6C5CE7");
    record7.set("display_order", 8);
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
    record8.id = "i0n3c972sbbko8g";
    record8.set("name", "General Knowledge");
    record8.set("description", "Current Affairs, History, Geography, Civics");
    record8.set("icon", "\ud83c\udf0d");
    record8.set("color", "#00B894");
    record8.set("display_order", 9);
  try {
    app.save(record8);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  const seededRecordIds = ["i0n3c972sbbko8g", "7s0kwi3t99iow32", "r0w13r3vmyuw8fd", "w9my5miwwqmjyva", "rgv4ylexpvntipo", "2veq54cnwrqcxmq", "fnv99nsyih8fvla", "fse7sae2kzjtw72", "slcnmopmm4zdp2a"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("subjects", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
