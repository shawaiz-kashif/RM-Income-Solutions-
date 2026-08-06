import ExcelJS from "exceljs";
import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.xlsx");
const SHEET_NAME = "Leads";
const HEADERS = ["Name", "Email", "Phone", "Zip Code", "Message", "Submitted At"];

export type Lead = {
  name: string;
  email: string;
  phone: string;
  zip: string;
  message: string;
};

// Serializes all reads/writes of leads.xlsx so concurrent submissions can't race each other.
let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task, task);
  queue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function loadWorkbook(): Promise<ExcelJS.Workbook> {
  const workbook = new ExcelJS.Workbook();
  try {
    await workbook.xlsx.readFile(LEADS_FILE);
  } catch {
    // File doesn't exist yet (or is unreadable) — start a fresh workbook.
  }
  if (!workbook.getWorksheet(SHEET_NAME)) {
    const sheet = workbook.addWorksheet(SHEET_NAME);
    sheet.addRow(HEADERS);
    sheet.getRow(1).font = { bold: true };
  }
  return workbook;
}

/** Appends a lead as the first data row (row 2) and returns the updated .xlsx file as a Buffer. */
export function appendLead(lead: Lead): Promise<Buffer> {
  return enqueue(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const workbook = await loadWorkbook();
    const sheet = workbook.getWorksheet(SHEET_NAME)!;

    sheet.insertRow(2, [
      lead.name,
      lead.email,
      lead.phone,
      lead.zip,
      lead.message,
      new Date().toISOString(),
    ]);

    const buffer = Buffer.from(await workbook.xlsx.writeBuffer());
    await fs.writeFile(LEADS_FILE, buffer);
    return buffer;
  });
}
