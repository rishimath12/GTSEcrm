"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export function DataTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: string[];
  rows: { id: string; cells: string[] }[];
}) {
  const [query, setQuery] = useState("");
  const filtered = rows.filter((row) =>
    row.cells.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <section className="card table-card" aria-label={title}>
      <div className="table-toolbar">
        <div>
          <h2>{title}</h2>
          <span className="muted small">
            {filtered.length} of {rows.length} records
          </span>
        </div>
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
      </div>
      <div className="table-scroll">
        <table>
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                {row.cells.map((cell, index) => (
                  <td key={index}>
                    {index === 0 ? (
                      <span className="table-primary">{cell}</span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="empty-state">
            No records match “{query}”. Try another search.
          </div>
        )}
      </div>
    </section>
  );
}
