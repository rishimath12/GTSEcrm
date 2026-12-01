"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DataRow {
  id: string;
  cells: string[];
  href?: string;
  fullCells?: string[];
  searchText?: string;
}

export function DataTable({
  title,
  columns,
  rows,
  fullColumns,
  fullDescriptions,
  initialFullView = false,
  emptyMessage = "No records to display.",
  recordTable = false,
}: {
  title: string;
  columns: string[];
  rows: DataRow[];
  fullColumns?: string[];
  fullDescriptions?: (string | undefined)[];
  initialFullView?: boolean;
  emptyMessage?: string;
  recordTable?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [fullView, setFullView] = useState(initialFullView);
  const hasRecordViews = Boolean(fullColumns);
  const shownColumns = fullView && fullColumns ? fullColumns : columns;
  const filtered = rows.filter((row) =>
    [...row.cells, ...(row.fullCells ?? []), row.searchText ?? ""]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section
      className={`card table-card${hasRecordViews || recordTable ? " record-table" : ""}`}
      aria-label={title}
    >
      <div className="table-toolbar">
        <div>
          <h2>{title}</h2>
          <span className="muted small" aria-live="polite">
            {filtered.length} of {rows.length} records
          </span>
        </div>
        <div className="table-controls">
          <label className="search-field">
            <Search size={16} />
            <span className="sr-only">Search {title.toLowerCase()}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search records…"
            />
          </label>
          {fullColumns && (
            <Button
              variant="outline"
              aria-pressed={fullView}
              onClick={() => setFullView((value) => !value)}
            >
              {fullView ? "Compact list view" : "Full table view"}
            </Button>
          )}
        </div>
      </div>
      {hasRecordViews && (
        <div className="table-view-description" aria-live="polite">
          {fullView
            ? `All ${shownColumns.length} original columns. Scroll horizontally to see every field.`
            : "Select a company or inquiry number to open the complete record."}
        </div>
      )}
      <div
        className="table-scroll"
        role="region"
        aria-label={`${title} table`}
        tabIndex={0}
      >
        <table className={fullView ? "full-record-table" : undefined}>
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              {shownColumns.map((column, index) => (
                <th key={column} scope="col">
                  {column}
                  {fullView && fullDescriptions?.[index] && (
                    <small>{fullDescriptions[index]}</small>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                {(fullView ? (row.fullCells ?? row.cells) : row.cells).map(
                  (cell, index) => (
                    <td key={index}>
                      {index === 0 && row.href ? (
                        <Link className="record-link" href={row.href}>
                          {cell}
                        </Link>
                      ) : index === 0 ? (
                        <span className="table-primary">{cell}</span>
                      ) : (
                        cell || (
                          <span
                            className="missing-field"
                            aria-label="Not provided"
                          >
                            —
                          </span>
                        )
                      )}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="empty-state">
            {query.trim()
              ? `No records match “${query}”. Try another search.`
              : emptyMessage}
          </div>
        )}
      </div>
    </section>
  );
}
