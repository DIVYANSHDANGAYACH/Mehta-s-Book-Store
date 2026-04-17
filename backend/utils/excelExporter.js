import fs from "fs";
import path from "path";
import xlsx from "xlsx";

const excelFilePath = path.join(process.cwd(), "data", "users.xlsx");

const ensureDataDirectory = () => {
  const dir = path.dirname(excelFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const appendUserToExcel = (user) => {
  ensureDataDirectory();

  let workbook;
  let worksheet;

  if (fs.existsSync(excelFilePath)) {
    workbook = xlsx.readFile(excelFilePath);
    worksheet = workbook.Sheets[workbook.SheetNames[0]];
  } else {
    workbook = xlsx.utils.book_new();
    worksheet = xlsx.utils.json_to_sheet([]);
    xlsx.utils.book_append_sheet(workbook, worksheet, "Users");
  }

  const existingRows = worksheet ? xlsx.utils.sheet_to_json(worksheet) : [];
  const nextRows = [
    ...existingRows,
    {
      name: user.name,
      email: user.email,
      userId: user._id.toString(),
      createdAt: new Date(user.createdAt).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata"
      })
    }
  ];

  const nextSheet = xlsx.utils.json_to_sheet(nextRows);
  workbook.Sheets[workbook.SheetNames[0]] = nextSheet;
  xlsx.writeFile(workbook, excelFilePath);
};

export { appendUserToExcel, excelFilePath };

