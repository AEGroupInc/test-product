import { useState } from "react";

import { Input } from "./ui";

const SHORTCUTS = [
  { keys: "g f", action: "Go to Fleet" },
  { keys: "g p", action: "Go to Products" },
  { keys: "g b", action: "Go to Baselines" },
  { keys: "g s", action: "Go to Settings" },
  { keys: "?", action: "Open this page" },
  { keys: "Esc", action: "Close dialogs" },
];

export default function ShortcutsPage() {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<"none" | "ascending" | "descending">("none");

  const query = filter.toLowerCase();
  const rows = SHORTCUTS.filter(
    ({ keys, action }) => keys.toLowerCase().includes(query) || action.toLowerCase().includes(query),
  );
  if (sort !== "none") {
    rows.sort((a, b) => sort === "ascending" ? a.action.localeCompare(b.action) : b.action.localeCompare(a.action));
  }

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Shortcuts</h1>
      <div className="max-w-sm space-y-2">
        <label className="block text-sm font-medium" htmlFor="shortcut-filter">
          Filter shortcuts
        </label>
        <Input id="shortcut-filter" value={filter} onChange={(event) => setFilter(event.target.value)} />
      </div>
      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-2" scope="col">Keys</th>
              <th scope="col" aria-sort={sort}>
                <button
                  className="w-full px-4 py-2 text-left hover:underline focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  type="button"
                  onClick={() => setSort((current) => current === "ascending" ? "descending" : "ascending")}
                >
                  Action <span aria-hidden="true">{sort === "ascending" ? "↑" : sort === "descending" ? "↓" : "↕"}</span>
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ keys, action }) => (
              <tr className="border-t border-border" key={keys}>
                <td className="px-4 py-3"><kbd className="rounded bg-muted px-2 py-1">{keys}</kbd></td>
                <td className="px-4 py-3">{action}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr className="border-t border-border">
                <td className="px-4 py-3 text-muted-foreground" colSpan={2}>No shortcuts match.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
