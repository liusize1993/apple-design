import type { ReactNode } from "react";
import "./Table.css";

/** macOS table column. Desktop form factor follows the macOS 26 UI Kit. */
export interface TableColumn<T> {
  /** Stable column id. */
  id: string;
  /** Header label. */
  label: string;
  /** Column width in px; omit for flexible. */
  width?: number;
  /** Cell alignment. Default "start". */
  align?: "start" | "center" | "end";
  /** Render a cell. */
  render: (row: T) => ReactNode;
}

export interface TableProps<T> {
  /** Columns left to right. */
  columns: TableColumn<T>[];
  /** Rows. */
  rows: T[];
  /** Stable row key. */
  rowKey: (row: T) => string;
  /** Selected row key; selected row uses the accent fill. */
  selectedKey?: string;
  /** Row click handler. */
  onRowClick?: (row: T) => void;
  /** Alternating row backgrounds, the macOS default. Default true. */
  alternating?: boolean;
  /** Extra class name. */
  className?: string;
}

/**
 * Table — macOS source-list table: 13pt text, compact rows, alternating
 * backgrounds, accent selection. On phone widths it scrolls horizontally
 * inside its container instead of squeezing columns.
 */
export function Table<T>({
  columns, rows, rowKey, selectedKey, onRowClick, alternating = true, className,
}: TableProps<T>): ReactNode {
  return (
    <div className={`ad-table-wrap${className ? ` ${className}` : ""}`}>
      <table className={`ad-table${alternating ? " ad-table--alternating" : ""}`}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.id} style={c.width ? { width: c.width } : undefined}
                className={c.align ? `ad-table--${c.align}` : undefined}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const key = rowKey(row);
            const selected = key === selectedKey;
            return (
              <tr key={key} aria-selected={selected}
                className={selected ? "ad-table-row--selected" : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}>
                {columns.map((c) => (
                  <td key={c.id} className={c.align ? `ad-table--${c.align}` : undefined}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
