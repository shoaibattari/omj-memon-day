
const fs = require("fs");
const path = require("path");

// ==========================================
// 1. NORMALIZE WHATSAPP NUMBER
// ==========================================

function normalizePhone(phone) {
  if (!phone) return "";

  let digits = String(phone).replace(/\D/g, "");

  // Pakistan international format
  if (digits.startsWith("0092") && digits.length === 14) {
    digits = digits.slice(4);
  } else if (digits.startsWith("92") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  // Validate Pakistani mobile number
  if (!/^3\d{9}$/.test(digits)) {
    return "";
  }

  return digits;
}

// ==========================================
// 2. NORMALIZE REGISTRATION STATUS
// ==========================================

function normalizeStatus(raw) {
  const value = String(raw || "").trim().toLowerCase();

  if (value === "approved") {
    return "Approved";
  }

  return "Pending";
}

// ==========================================
// 3. PARSE CSV OR TSV FILE
// ==========================================

function parseDelimitedTable(rawText) {
  const text = String(rawText || "").replace(/^\uFEFF/, "");

  const firstLine = text.split(/\r?\n/, 1)[0] || "";
  const delimiter = firstLine.includes("\t") ? "\t" : ",";

  const rows = [];

  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }

      continue;
    }

    if (ch === '"' && cell.trim() === "") {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      row.push(cell.trim());

      if (row.some((value) => value.length > 0)) {
        rows.push(row);
      }

      row = [];
      cell = "";

      if (ch === "\r" && next === "\n") {
        i++;
      }
    } else {
      cell += ch;
    }
  }

  if (inQuotes) {
    throw new Error("Invalid CSV/TSV: Unclosed quotation mark.");
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());

    if (row.some((value) => value.length > 0)) {
      rows.push(row);
    }
  }

  return rows;
}

// ==========================================
// 4. EXTRACT STUDENT RECORDS
// ==========================================

function parseRecordsFromText(rawText) {
  const rows = parseDelimitedTable(rawText);

  if (rows.length === 0) {
    throw new Error("The input file is empty.");
  }

  const headers = rows[0].map((header) =>
    String(header)
      .trim()
      .toLowerCase()
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
  );

  // Find columns dynamically
  function findColExactOrIncludes(
    exactList = [],
    includesList = [],
    excludeList = []
  ) {
    const isAllowed = (header) =>
      !excludeList.some((item) => header.includes(item));

    const exactIndex = headers.findIndex(
      (header) =>
        exactList.includes(header) && isAllowed(header)
    );

    if (exactIndex !== -1) {
      return exactIndex;
    }

    return headers.findIndex(
      (header) =>
        includesList.some((item) => header.includes(item)) &&
        isAllowed(header)
    );
  }

  // Student ID
  const idxStudentId = findColExactOrIncludes(
    ["student id", "studentid", "new student id"],
    ["student id", "registration id"]
  );

  // Student Name
  const idxName = findColExactOrIncludes(
    ["name", "full name", "student name"],
    ["name"],
    ["father", "husband", "guardian", "community", "trainer"]
  );

  // Guardian Name
  const idxGuardian = findColExactOrIncludes(
    ["father/husband/guardian name", "guardian name"],
    ["father", "husband", "guardian"],
    ["phone", "contact", "number", "whatsapp"]
  );

  // WhatsApp Number
  const idxWhatsapp = findColExactOrIncludes(
    [
      "whatsapp",
      "whatsapp number",
      "whatsapp no",
      "mobile number",
      "contact number",
      "phone number"
    ],
    ["whatsapp", "mobile", "contact", "phone"],
    ["father", "husband", "guardian", "emergency"]
  );

  // Classroom or Group
  const idxGroup = findColExactOrIncludes(
    ["group", "classroom", "class room", "batch"],
    ["group", "classroom", "class room", "batch"],
    ["link", "status", "whatsapp"]
  );

  // Registration Status
  const idxStatus = findColExactOrIncludes(
    [
      "status",
      "registration status",
      "approval status",
      "admission status"
    ],
    ["registration status", "approval status", "admission status"],
    ["marital", "martial", "payment", "assignment"]
  );

  // Validate required columns
  const missingHeaders = [];

  if (idxStudentId === -1) missingHeaders.push("Student ID");
  if (idxName === -1) missingHeaders.push("Name");
  if (idxWhatsapp === -1) missingHeaders.push("WhatsApp Number");
  if (idxStatus === -1) missingHeaders.push("Status");

  if (missingHeaders.length > 0) {
    throw new Error(
      `Missing required headers: ${missingHeaders.join(", ")}\n` +
      `Available headers: ${headers.join(" | ")}`
    );
  }

  const records = [];
  const usedStudentIds = new Set();

  // Process every student row
  for (let i = 1; i < rows.length; i++) {
    const cols = rows[i];

    const studentId = String(cols[idxStudentId] || "").trim();
    const name = String(cols[idxName] || "").trim();
    const normPhone = normalizePhone(cols[idxWhatsapp]);

    // Skip incomplete records
    if (!studentId || !name || !normPhone) {
      console.warn(`Skipped row ${i + 1}: Invalid or missing data.`);
      continue;
    }

    // Skip duplicate student IDs
    const uniqueId = studentId.toLowerCase();

    if (usedStudentIds.has(uniqueId)) {
      console.warn(`Skipped duplicate Student ID: ${studentId}`);
      continue;
    }

    usedStudentIds.add(uniqueId);

    const student = {
      studentId,
      name,

      guardianName:
        idxGuardian !== -1
          ? String(cols[idxGuardian] || "").trim()
          : "",

      normPhone,

      group:
        idxGroup !== -1
          ? String(cols[idxGroup] || "").trim()
          : "",

      status: normalizeStatus(cols[idxStatus])
    };

    records.push(student);
  }

  return records;
}

// ==========================================
// 5. IMPORT AND GENERATE JSON FILE
// ==========================================

function importFile(inputPath) {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input file not found: ${inputPath}`);
  }

  const raw = fs.readFileSync(inputPath, "utf8");
  const records = parseRecordsFromText(raw);

  if (records.length === 0) {
    throw new Error("No valid student records found.");
  }

  const outPath = path.join(
    __dirname,
    "..",
    "src",
    "data",
    "courseRegistrations.json"
  );

  // Create output directory if it does not exist
  fs.mkdirSync(path.dirname(outPath), {
    recursive: true
  });

  // Save JSON file
  fs.writeFileSync(
    outPath,
    JSON.stringify(records, null, 2) + "\n",
    "utf8"
  );

  const approved = records.filter(
    (student) => student.status === "Approved"
  ).length;

  const pending = records.filter(
    (student) => student.status === "Pending"
  ).length;

  console.log("\n====================================");
  console.log("COURSE DATA IMPORT SUCCESSFUL");
  console.log("====================================");
  console.log(`Total Students : ${records.length}`);
  console.log(`Approved       : ${approved}`);
  console.log(`Pending        : ${pending}`);
  console.log(`Output File    : ${outPath}`);
  console.log("====================================\n");

  return records;
}

// ==========================================
// 6. COMMAND LINE EXECUTION
// ==========================================

if (require.main === module) {
  const inputArg = process.argv[2];

  if (!inputArg) {
    console.error(
      "Usage: node scripts/import-course-data.js <file.csv|file.tsv>"
    );

    process.exit(1);
  }

  try {
    importFile(path.resolve(inputArg));
  } catch (error) {
    console.error("Import failed:", error.message);
    process.exit(1);
  }
}

// ==========================================
// 7. EXPORT FUNCTIONS
// ==========================================

module.exports = {
  normalizePhone,
  normalizeStatus,
  parseDelimitedTable,
  parseRecordsFromText,
  importFile
};
