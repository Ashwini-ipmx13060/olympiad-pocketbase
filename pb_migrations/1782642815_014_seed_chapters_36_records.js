/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("chapters");

  const record0 = new Record(collection);
    record0.id = "3g9598wprrabx5l";
    record0.set("name", "Algebra Fundamentals");
    const record0_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mathematics'");
    if (!record0_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mathematics'\""); }
    record0.set("subject_id", record0_subject_idLookup.id);
    record0.set("description", "Linear equations, quadratic equations, polynomials");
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
    record1.id = "wxmd8b3vl54rgzv";
    record1.set("name", "Geometry and Trigonometry");
    const record1_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mathematics'");
    if (!record1_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mathematics'\""); }
    record1.set("subject_id", record1_subject_idLookup.id);
    record1.set("description", "Triangles, circles, trigonometric ratios");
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
    record2.id = "5d9gl81y2w4e920";
    record2.set("name", "Calculus Basics");
    const record2_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mathematics'");
    if (!record2_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mathematics'\""); }
    record2.set("subject_id", record2_subject_idLookup.id);
    record2.set("description", "Limits, derivatives, integrals");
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
    record3.id = "wqz9nnklgpoby8x";
    record3.set("name", "Statistics and Probability");
    const record3_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mathematics'");
    if (!record3_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mathematics'\""); }
    record3.set("subject_id", record3_subject_idLookup.id);
    record3.set("description", "Mean, median, mode, probability distributions");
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
    record4.id = "8j2mtnvnawae0mj";
    record4.set("name", "Matter and Its Properties");
    const record4_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Science'");
    if (!record4_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Science'\""); }
    record4.set("subject_id", record4_subject_idLookup.id);
    record4.set("description", "States of matter, physical and chemical changes");
    record4.set("display_order", 1);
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
    record5.id = "4wuiwk1k2dg7po2";
    record5.set("name", "Energy and Motion");
    const record5_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Science'");
    if (!record5_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Science'\""); }
    record5.set("subject_id", record5_subject_idLookup.id);
    record5.set("description", "Force, work, energy, simple machines");
    record5.set("display_order", 2);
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
    record6.id = "kvew6lxmo7osq2g";
    record6.set("name", "Waves and Sound");
    const record6_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Science'");
    if (!record6_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Science'\""); }
    record6.set("subject_id", record6_subject_idLookup.id);
    record6.set("description", "Sound waves, light waves, electromagnetic spectrum");
    record6.set("display_order", 3);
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
    record7.id = "ip0clijapuwgg35";
    record7.set("name", "Life Processes");
    const record7_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Science'");
    if (!record7_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Science'\""); }
    record7.set("subject_id", record7_subject_idLookup.id);
    record7.set("description", "Photosynthesis, respiration, digestion");
    record7.set("display_order", 4);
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
    record8.id = "x9b0e19nddxixph";
    record8.set("name", "Mechanics");
    const record8_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Physics'");
    if (!record8_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Physics'\""); }
    record8.set("subject_id", record8_subject_idLookup.id);
    record8.set("description", "Motion, forces, Newton's laws");
    record8.set("display_order", 1);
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
    record9.id = "u81abyqeqgwgz88";
    record9.set("name", "Thermodynamics");
    const record9_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Physics'");
    if (!record9_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Physics'\""); }
    record9.set("subject_id", record9_subject_idLookup.id);
    record9.set("description", "Heat, temperature, laws of thermodynamics");
    record9.set("display_order", 2);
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
    record10.id = "w9b9p9wqkf0d8u4";
    record10.set("name", "Electricity and Magnetism");
    const record10_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Physics'");
    if (!record10_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Physics'\""); }
    record10.set("subject_id", record10_subject_idLookup.id);
    record10.set("description", "Electric charge, current, magnetic fields");
    record10.set("display_order", 3);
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
    record11.id = "0w6ta3mdi9ek1th";
    record11.set("name", "Optics");
    const record11_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Physics'");
    if (!record11_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Physics'\""); }
    record11.set("subject_id", record11_subject_idLookup.id);
    record11.set("description", "Light, reflection, refraction, lenses");
    record11.set("display_order", 4);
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
    record12.id = "bfz24iqup1lhjx8";
    record12.set("name", "Atomic Structure");
    const record12_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Chemistry'");
    if (!record12_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Chemistry'\""); }
    record12.set("subject_id", record12_subject_idLookup.id);
    record12.set("description", "Atoms, electrons, periodic table");
    record12.set("display_order", 1);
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
    record13.id = "eieyvxxb72fgfon";
    record13.set("name", "Chemical Bonding");
    const record13_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Chemistry'");
    if (!record13_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Chemistry'\""); }
    record13.set("subject_id", record13_subject_idLookup.id);
    record13.set("description", "Ionic bonds, covalent bonds, metallic bonds");
    record13.set("display_order", 2);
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
    record14.id = "9fg2f7by5fcxs7h";
    record14.set("name", "Organic Chemistry");
    const record14_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Chemistry'");
    if (!record14_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Chemistry'\""); }
    record14.set("subject_id", record14_subject_idLookup.id);
    record14.set("description", "Hydrocarbons, functional groups, reactions");
    record14.set("display_order", 3);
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
    record15.id = "05uz6lej1pvnwpo";
    record15.set("name", "Reactions and Equations");
    const record15_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Chemistry'");
    if (!record15_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Chemistry'\""); }
    record15.set("subject_id", record15_subject_idLookup.id);
    record15.set("description", "Balancing equations, stoichiometry, redox reactions");
    record15.set("display_order", 4);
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
    record16.id = "roit2ljdrh790nb";
    record16.set("name", "Cell Biology");
    const record16_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Biology'");
    if (!record16_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Biology'\""); }
    record16.set("subject_id", record16_subject_idLookup.id);
    record16.set("description", "Cell structure, organelles, cell division");
    record16.set("display_order", 1);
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
    record17.id = "4shtm0c24d67o7b";
    record17.set("name", "Genetics");
    const record17_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Biology'");
    if (!record17_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Biology'\""); }
    record17.set("subject_id", record17_subject_idLookup.id);
    record17.set("description", "Heredity, DNA, mutations, evolution");
    record17.set("display_order", 2);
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
    record18.id = "ym7fuiprf4mrriy";
    record18.set("name", "Human Physiology");
    const record18_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Biology'");
    if (!record18_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Biology'\""); }
    record18.set("subject_id", record18_subject_idLookup.id);
    record18.set("description", "Nervous system, circulatory system, digestion");
    record18.set("display_order", 3);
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
    record19.id = "jy4kcjhx0c3xeit";
    record19.set("name", "Ecology");
    const record19_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Biology'");
    if (!record19_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Biology'\""); }
    record19.set("subject_id", record19_subject_idLookup.id);
    record19.set("description", "Ecosystems, food chains, biodiversity");
    record19.set("display_order", 4);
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
    record20.id = "8fgcj7nyweadv07";
    record20.set("name", "Logical Reasoning");
    const record20_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mental Ability'");
    if (!record20_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mental Ability'\""); }
    record20.set("subject_id", record20_subject_idLookup.id);
    record20.set("description", "Syllogisms, analogies, series completion");
    record20.set("display_order", 1);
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
    record21.id = "7picfv76g30oey5";
    record21.set("name", "Analytical Reasoning");
    const record21_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mental Ability'");
    if (!record21_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mental Ability'\""); }
    record21.set("subject_id", record21_subject_idLookup.id);
    record21.set("description", "Puzzles, arrangements, coding-decoding");
    record21.set("display_order", 2);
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
    record22.id = "47utl8sil1rav2j";
    record22.set("name", "Spatial Reasoning");
    const record22_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mental Ability'");
    if (!record22_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mental Ability'\""); }
    record22.set("subject_id", record22_subject_idLookup.id);
    record22.set("description", "Geometry, visualization, pattern recognition");
    record22.set("display_order", 3);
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
    record23.id = "teely9h84kgz0rp";
    record23.set("name", "Quantitative Reasoning");
    const record23_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Mental Ability'");
    if (!record23_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Mental Ability'\""); }
    record23.set("subject_id", record23_subject_idLookup.id);
    record23.set("description", "Number series, mathematical operations");
    record23.set("display_order", 4);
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
    record24.id = "g8qub4ath1vzkfr";
    record24.set("name", "Grammar Fundamentals");
    const record24_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='English'");
    if (!record24_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='English'\""); }
    record24.set("subject_id", record24_subject_idLookup.id);
    record24.set("description", "Parts of speech, tenses, sentence structure");
    record24.set("display_order", 1);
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
    record25.id = "c43i2xr8o4z63lq";
    record25.set("name", "Vocabulary and Idioms");
    const record25_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='English'");
    if (!record25_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='English'\""); }
    record25.set("subject_id", record25_subject_idLookup.id);
    record25.set("description", "Word meanings, synonyms, antonyms, idioms");
    record25.set("display_order", 2);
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
    record26.id = "wpw55h135zbb9v7";
    record26.set("name", "Reading Comprehension");
    const record26_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='English'");
    if (!record26_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='English'\""); }
    record26.set("subject_id", record26_subject_idLookup.id);
    record26.set("description", "Passage analysis, inference, main idea");
    record26.set("display_order", 3);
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
    record27.id = "e2x8lekdlswedww";
    record27.set("name", "Writing Skills");
    const record27_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='English'");
    if (!record27_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='English'\""); }
    record27.set("subject_id", record27_subject_idLookup.id);
    record27.set("description", "Essay writing, letter writing, paragraph formation");
    record27.set("display_order", 4);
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
    record28.id = "557s7biv6rwlgle";
    record28.set("name", "Programming Basics");
    const record28_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Computer Science'");
    if (!record28_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Computer Science'\""); }
    record28.set("subject_id", record28_subject_idLookup.id);
    record28.set("description", "Variables, loops, functions, data types");
    record28.set("display_order", 1);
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
    record29.id = "04fonz625h9jnkd";
    record29.set("name", "Data Structures");
    const record29_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Computer Science'");
    if (!record29_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Computer Science'\""); }
    record29.set("subject_id", record29_subject_idLookup.id);
    record29.set("description", "Arrays, linked lists, stacks, queues, trees");
    record29.set("display_order", 2);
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
    record30.id = "rbvkekbe47s0ha5";
    record30.set("name", "Algorithms");
    const record30_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Computer Science'");
    if (!record30_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Computer Science'\""); }
    record30.set("subject_id", record30_subject_idLookup.id);
    record30.set("description", "Sorting, searching, dynamic programming");
    record30.set("display_order", 3);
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
    record31.id = "49x0dypesngbztp";
    record31.set("name", "Web Development");
    const record31_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='Computer Science'");
    if (!record31_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='Computer Science'\""); }
    record31.set("subject_id", record31_subject_idLookup.id);
    record31.set("description", "HTML, CSS, JavaScript, databases");
    record31.set("display_order", 4);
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
    record32.id = "wr1yx63jz74kq5y";
    record32.set("name", "History");
    const record32_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='General Knowledge'");
    if (!record32_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='General Knowledge'\""); }
    record32.set("subject_id", record32_subject_idLookup.id);
    record32.set("description", "Ancient, medieval, and modern history");
    record32.set("display_order", 1);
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
    record33.id = "v804a4nav6cqx9g";
    record33.set("name", "Geography");
    const record33_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='General Knowledge'");
    if (!record33_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='General Knowledge'\""); }
    record33.set("subject_id", record33_subject_idLookup.id);
    record33.set("description", "Physical geography, political geography, climate");
    record33.set("display_order", 2);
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
    record34.id = "fqutol0tuvbmqmf";
    record34.set("name", "Civics and Government");
    const record34_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='General Knowledge'");
    if (!record34_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='General Knowledge'\""); }
    record34.set("subject_id", record34_subject_idLookup.id);
    record34.set("description", "Constitution, government structure, rights");
    record34.set("display_order", 3);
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
    record35.id = "x9xbn081jpxqlsy";
    record35.set("name", "Current Affairs");
    const record35_subject_idLookup = app.findFirstRecordByFilter("subjects", "name='General Knowledge'");
    if (!record35_subject_idLookup) { throw new Error("Lookup failed for subject_id: no record in 'subjects' matching \"name='General Knowledge'\""); }
    record35.set("subject_id", record35_subject_idLookup.id);
    record35.set("description", "Recent events, news, international relations");
    record35.set("display_order", 4);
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
  const seededRecordIds = ["x9xbn081jpxqlsy", "fqutol0tuvbmqmf", "v804a4nav6cqx9g", "wr1yx63jz74kq5y", "49x0dypesngbztp", "rbvkekbe47s0ha5", "04fonz625h9jnkd", "557s7biv6rwlgle", "e2x8lekdlswedww", "wpw55h135zbb9v7", "c43i2xr8o4z63lq", "g8qub4ath1vzkfr", "teely9h84kgz0rp", "47utl8sil1rav2j", "7picfv76g30oey5", "8fgcj7nyweadv07", "jy4kcjhx0c3xeit", "ym7fuiprf4mrriy", "4shtm0c24d67o7b", "roit2ljdrh790nb", "05uz6lej1pvnwpo", "9fg2f7by5fcxs7h", "eieyvxxb72fgfon", "bfz24iqup1lhjx8", "0w6ta3mdi9ek1th", "w9b9p9wqkf0d8u4", "u81abyqeqgwgz88", "x9b0e19nddxixph", "ip0clijapuwgg35", "kvew6lxmo7osq2g", "4wuiwk1k2dg7po2", "8j2mtnvnawae0mj", "wqz9nnklgpoby8x", "5d9gl81y2w4e920", "wxmd8b3vl54rgzv", "3g9598wprrabx5l"];
  for (const seededRecordId of seededRecordIds) {
    try {
      app.delete(app.findRecordById("chapters", seededRecordId));
    } catch (error) {
      if (error.message.includes("no rows in result set")) {
        continue;
      }
      throw error;
    }
  }
})
