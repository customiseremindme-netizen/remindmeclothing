/** CSV building for the dashboard downloads (opens cleanly in Excel and Google Sheets). */

type Cell = string | number | null | undefined;

function cell(value: Cell) {
  // One line per record: line breaks inside a cell become " / ".
  let s = value == null ? "" : String(value).replace(/\r\n|\r|\n/g, " / ");
  // Stop spreadsheet apps treating text as a formula (CSV injection): at the start of the cell, and
  // after a ";", where Excel set to semicolon separators starts a new cell even inside quotes.
  s = s.replace(/(^|;)(\s*)(?=[=+\-@])/g, "$1$2'");
  if (s.startsWith("\t")) s = `'${s}`;
  return /[",;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function csvResponse(filename: string, header: string[], rows: Cell[][]) {
  const body = [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response(`﻿${body}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
