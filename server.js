const express = require("express");
const path = require("path");
const fs = require("fs");
const xlsx = require("xlsx");

const app = express();
const PORT = 3000;

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "users.xlsx");
const SHEET_NAME = "Users";

app.use(express.json());
app.use(express.static(__dirname));

// Ensure folder & excel file exist
function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    const workbook = xlsx.utils.book_new();
    const worksheet = xlsx.utils.json_to_sheet([]);
    xlsx.utils.book_append_sheet(workbook, worksheet, SHEET_NAME);
    xlsx.writeFile(workbook, DATA_FILE);
  }
}

// Read users from Excel
function readUsers() {
  ensureDataFile();
  const workbook = xlsx.readFile(DATA_FILE);
  const worksheet = workbook.Sheets[SHEET_NAME];
  return xlsx.utils.sheet_to_json(worksheet);
}

// Write users to Excel
function writeUsers(rows) {
  const workbook = xlsx.utils.book_new();
  const worksheet = xlsx.utils.json_to_sheet(rows);
  xlsx.utils.book_append_sheet(workbook, worksheet, SHEET_NAME);
  xlsx.writeFile(workbook, DATA_FILE);
}

// Login API (store credentials)
app.post("/api/store-credentials", (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({
      ok: false,
      message: "Missing fields",
    });
  }

  try {
    const rows = readUsers();

    rows.push({
      username: username,
      password: password, // plain password
      createdAt: new Date().toISOString(),
    });

    writeUsers(rows);

    // Always invalid message (as you wanted)
    return res.json({
      ok: false,
      message: "Username or password invalid",
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: "Server error",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
