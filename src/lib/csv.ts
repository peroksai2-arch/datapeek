import type { Cell, Column, Row } from './types'

function field(value: Cell): string {
  const text = String(value ?? '')
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text
}

export function serializeCsv(columns: Column[], rows: Row[]): string {
  const header = columns.map((column) => field(column.name)).join(',')
  const records = rows.map((row) => columns.map((column) => field(row[column.name])).join(','))
  return [header, ...records].join('\r\n') + '\r\n'
}
