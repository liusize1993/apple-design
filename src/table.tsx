import { useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "./shell";

/** Field importance. Semantic priority, never a platform name. */
export type ColumnPriority = "primary" | "secondary" | "detail";

export interface TableColumn<T> {
  /** Field key, also the sort key. */
  key: string;
  /** Header label. */
  title: ReactNode;
  /** Cell alignment. Default left. */
  align?: "left" | "center" | "right";
  /** Whether the column can sort. Default false. */
  sortable?: boolean;
  /** Importance: primary stays visible, detail expands. Default primary. */
  priority?: ColumnPriority;
  /** Cell renderer. Defaults to the raw field value. */
  render?: (row: T) => ReactNode;
}

export interface SortState {
  /** Sorted column key. */
  key: string;
  /** Sort direction. */
  direction: "asc" | "desc";
}

export interface TableProps<T> {
  /** Column definitions, identical on phone and desktop. */
  columns: TableColumn<T>[];
  /** Rows. The page owns the data; the table never mutates it. */
  data: T[];
  /** Returns a stable key per row. */
  rowKey: (row: T) => string;
  /** Loading state. Default false. */
  loading?: boolean;
  /** Current sort. Controlled when provided. */
  sort?: SortState;
  /** Fires with the next sort state. */
  onSortChange?: (sort: SortState) => void;
  /** Fires with the pressed row. */
  onRowClick?: (row: T) => void;
  /** Empty message. Default 暂无数据. */
  emptyText?: string;
}

/**
 * Table. Regular form is a full table with header sorting; compact form is a
 * card list where primary fields lead and detail fields expand. Sort state is
 * shared: header press and card sort menu write the same value.
 */
export function Table<T>({
  columns, data, rowKey, loading = false, sort, onSortChange, onRowClick, emptyText = "暂无数据",
}: TableProps<T>) {
  const form = useForm();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const toggleSort = (key: string) => {
    const direction = sort?.key === key && sort.direction === "asc" ? "desc" : "asc";
    onSortChange?.({ key, direction });
  };
  const cell = (col: TableColumn<T>, row: T): ReactNode =>
    col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "");

  if (loading) return <div className="ad-table-state" role="status">加载中</div>;
  if (data.length === 0) return <div className="ad-table-state">{emptyText}</div>;

  if (form === "compact") {
    const primary = columns.filter((c) => (c.priority ?? "primary") === "primary");
    const secondary = columns.filter((c) => c.priority === "secondary");
    const detail = columns.filter((c) => c.priority === "detail");
    const sortable = columns.filter((c) => c.sortable);
    return (
      <div className="ad-table-cards">
        {sortable.length > 0 ? (
          <div className="ad-table-sortbar">
            {sortable.map((col) => (
              <button key={col.key} type="button" className="ad-sort-chip" onClick={() => toggleSort(col.key)}>
                {col.title}{sort?.key === col.key ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}
              </button>
            ))}
          </div>
        ) : null}
        {data.map((row) => {
          const key = rowKey(row);
          const isOpen = expanded === key;
          return (
            <article key={key} className="ad-table-card">
              <button type="button" className="ad-table-card-main" onClick={() => onRowClick?.(row)}>
                {primary.map((col) => (
                  <span key={col.key} className="ad-table-card-primary" data-align={col.align}>{cell(col, row)}</span>
                ))}
              </button>
              {secondary.length > 0 ? (
                <div className="ad-table-card-secondary">
                  {secondary.map((col) => (
                    <span key={col.key}>{col.title} {cell(col, row)}</span>
                  ))}
                </div>
              ) : null}
              {detail.length > 0 ? (
                <>
                  <button
                    type="button"
                    className="ad-table-expand"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : key)}
                  >
                    {isOpen ? "收起" : "展开"}
                  </button>
                  {isOpen ? (
                    <dl className="ad-table-detail">
                      {detail.map((col) => (
                        <div key={col.key}><dt>{col.title}</dt><dd>{cell(col, row)}</dd></div>
                      ))}
                    </dl>
                  ) : null}
                </>
              ) : null}
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="ad-table-wrap"
      data-scrolled={scrolled ? true : undefined}
      onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 2)}
    >
      <table className="ad-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} data-align={col.align}>
                {col.sortable ? (
                  <button type="button" className="ad-th-sort" onClick={() => toggleSort(col.key)}>
                    {col.title}{sort?.key === col.key ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}
                  </button>
                ) : col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={rowKey(row)} onClick={() => onRowClick?.(row)} data-clickable={onRowClick ? true : undefined}>
              {columns.map((col) => (
                <td key={col.key} data-align={col.align}>{cell(col, row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
