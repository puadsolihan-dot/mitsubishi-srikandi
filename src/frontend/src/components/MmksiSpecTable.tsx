import { createActor } from "@/backend";
import type { VehicleSpecData } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { useEffect, useRef, useState } from "react";

const SPEC_CSS = `
.spec-wrap{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
.spec-wrap table{border-collapse:collapse;width:100%;min-width:640px;font-size:13px}
.spec-scr{overflow-x:auto;-webkit-overflow-scrolling:touch}
.spec-scr::-webkit-scrollbar{display:none}
.spec-scr{-ms-overflow-style:none;scrollbar-width:none}
.spec-wrap .sh{background:#CC0000;color:#fff;box-shadow:0 3px 16px rgba(204,0,0,.25)}
.spec-wrap .sh th{padding:8px 16px;font-weight:700;text-align:center;border-bottom:1px solid #990000}
.spec-wrap .sh th:first-child{text-align:left}
.spec-wrap .sh th+th{border-left:1px solid #990000}
.spec-wrap .st{cursor:pointer;transition:background-color 250ms ease,color 250ms ease,box-shadow 250ms ease,border-color 250ms ease;border-bottom:1px solid #c8c8cc;background:#e5e5e7;color:#1a1a1a}
.spec-wrap .st:hover{background:#dbdbdf}
.spec-wrap .st:active{background:#d0d0d4}
.spec-wrap .st.on{border-bottom-color:#e5e5e5;background:#1a1c1e;color:#fff;box-shadow:0 3px 12px rgba(0,0,0,.2)}
.spec-wrap .st.on:hover{background:#26282b}
.spec-wrap .st.on:active{background:#121314}
.spec-wrap .st td{padding:8px 16px}
.spec-wrap .sl{display:flex;align-items:center}
.spec-wrap .sn{font-weight:700;font-size:13px;letter-spacing:.14em}
.spec-wrap .sr{display:flex;align-items:center;justify-content:flex-end}
.spec-wrap .sb{width:0;height:0;border-radius:2px;background:#CC0000;margin-left:0;flex-shrink:0;transition:width .25s cubic-bezier(.34,1.56,.64,1) .05s,height .25s cubic-bezier(.34,1.56,.64,1) .05s,margin .25s cubic-bezier(.34,1.56,.64,1) .05s}
.spec-wrap .st.on .sb{width:6px;height:6px;margin-left:10px}
.spec-wrap .sc{width:14px;height:14px;opacity:.35;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .25s ease}
.spec-wrap .st.on .sc{transform:rotate(180deg);opacity:.6}
.spec-wrap .bw{padding:0;border:0;background:transparent}
.spec-wrap .bd{max-height:0;overflow:hidden;transition:max-height .5s cubic-bezier(.32,.72,0,1);opacity:0}
.spec-wrap .bd.on{opacity:1}
.spec-wrap .dr{opacity:0;transform:translateX(10px);transition:opacity .3s,transform .3s}
.spec-wrap .dr.v{opacity:1;transform:translateX(0)}
.spec-wrap .dr td{padding:8px 16px;color:#404040;border-left:1px solid #e5e5e5;text-align:center}
.spec-wrap .dr td:first-child{padding-left:24px;text-align:left;color:#555;border-left:none}
.spec-wrap .w{background:#fff}
.spec-wrap .g{background:#f9fafb}
.spec-wrap .dr+.dr{border-top:1px solid #f0f0f0}
`;

interface SpecHeaderBlockProps {
  specData: VehicleSpecData;
}

function SpecHeaderBlock({ specData }: SpecHeaderBlockProps) {
  const { header, columns, tabs } = specData;
  const sortedCols = [...columns].sort(
    (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
  );
  const sortedTabs = [...tabs].sort(
    (a, b) => Number(a.tab.sortOrder) - Number(b.tab.sortOrder),
  );
  const defaultOpen =
    sortedTabs.find((t) => t.tab.isDefaultOpen)?.tab.id ??
    sortedTabs[0]?.tab.id ??
    null;
  const [openTabId, setOpenTabId] = useState<string | null>(defaultOpen);
  const bodyRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const totalCols = 1 + sortedCols.length;
  const variantWidth =
    sortedCols.length > 0 ? ((100 - 34) / sortedCols.length).toFixed(2) : "33";

  function animateRows(bodyEl: HTMLDivElement) {
    const rows = bodyEl.querySelectorAll<HTMLElement>(".dr");
    for (const r of Array.from(rows)) {
      r.classList.remove("v");
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        for (const r of Array.from(rows)) {
          r.classList.add("v");
        }
      });
    });
  }

  function handleTabClick(tabId: string, rowCount: number) {
    if (openTabId === tabId) {
      setOpenTabId(null);
    } else {
      setOpenTabId(tabId);
      setTimeout(() => {
        const bodyEl = bodyRefs.current[tabId];
        if (bodyEl) {
          bodyEl.style.maxHeight = `${rowCount * 38}px`;
          animateRows(bodyEl);
        }
      }, 0);
    }
  }

  // Set initial open state
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    if (!openTabId) return;
    const bodyEl = bodyRefs.current[openTabId];
    if (!bodyEl) return;
    const tabData = sortedTabs.find((t) => t.tab.id === openTabId);
    if (!tabData) return;
    bodyEl.style.maxHeight = `${tabData.rows.length * 38}px`;
    animateRows(bodyEl);
  }, []);

  return (
    <div className="mb-8" data-ocid="mmksi_spec.header_block">
      <h2
        style={{
          fontWeight: 800,
          fontSize: "13px",
          letterSpacing: ".15em",
          textTransform: "uppercase",
          margin: "0 0 10px",
          color: "#1a1a1a",
        }}
      >
        {header.title}
      </h2>
      <div className="spec-scr">
        <table>
          <colgroup>
            <col style={{ width: "34%" }} />
            {sortedCols.map((col) => (
              <col key={col.id} style={{ width: `${variantWidth}%` }} />
            ))}
          </colgroup>
          <thead>
            <tr className="sh">
              <th />
              {sortedCols.map((col) => (
                <th key={col.id}>{col.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedTabs.map((tabData) => {
              const tab = tabData.tab;
              const isOpen = openTabId === tab.id;
              const sortedRows = [...tabData.rows].sort(
                (a, b) => Number(a.row.sortOrder) - Number(b.row.sortOrder),
              );

              return (
                <>
                  <tr
                    key={`tab-${tab.id}`}
                    className={`st${isOpen ? " on" : ""}`}
                    onClick={() => handleTabClick(tab.id, sortedRows.length)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        handleTabClick(tab.id, sortedRows.length);
                    }}
                    data-ocid={`mmksi_spec.tab.${tab.id}`}
                  >
                    <td colSpan={totalCols}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div className="sl">
                          <span className="sn">{tab.name}</span>
                          <div className="sb" />
                        </div>
                        <div className="sr">
                          <svg
                            className="sc"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                          >
                            <title>chevron</title>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr key={`body-${tab.id}`} className="bw">
                    <td colSpan={totalCols}>
                      <div
                        ref={(el) => {
                          bodyRefs.current[tab.id] = el;
                        }}
                        className={`bd${isOpen ? " on" : ""}`}
                        style={isOpen ? undefined : { maxHeight: 0 }}
                      >
                        <table>
                          <colgroup>
                            <col style={{ width: "34%" }} />
                            {sortedCols.map((col) => (
                              <col
                                key={col.id}
                                style={{ width: `${variantWidth}%` }}
                              />
                            ))}
                          </colgroup>
                          <tbody>
                            {sortedRows.map((rowData, rowIdx) => {
                              const row = rowData.row;
                              const cells = [...rowData.cells].sort(
                                (a, b) =>
                                  sortedCols.findIndex(
                                    (c) => c.id === a.columnId,
                                  ) -
                                  sortedCols.findIndex(
                                    (c) => c.id === b.columnId,
                                  ),
                              );
                              const rowClass = `dr ${rowIdx % 2 === 0 ? "w" : "g"}`;

                              // Merged full row: empty label + 1 cell spanning all cols
                              if (
                                !row.rowLabel &&
                                cells.length === 1 &&
                                Number(cells[0].colspan) === sortedCols.length
                              ) {
                                return (
                                  <tr key={row.id} className={rowClass}>
                                    <td colSpan={totalCols}>
                                      {cells[0].value}
                                    </td>
                                  </tr>
                                );
                              }

                              // Standard row with label + cells
                              return (
                                <tr key={row.id} className={rowClass}>
                                  <td>{row.rowLabel}</td>
                                  {(() => {
                                    const rendered: React.ReactElement[] = [];
                                    let _colIdx = 0;
                                    for (const cell of cells) {
                                      const span = Number(cell.colspan);
                                      rendered.push(
                                        span > 1 ? (
                                          <td key={cell.id} colSpan={span}>
                                            {cell.value}
                                          </td>
                                        ) : (
                                          <td key={cell.id}>{cell.value}</td>
                                        ),
                                      );
                                      _colIdx += span;
                                    }
                                    return rendered;
                                  })()}
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                </>
              );
            })}
          </tbody>
        </table>
      </div>
      <p
        style={{
          fontSize: "11px",
          color: "#888",
          fontStyle: "italic",
          marginTop: "6px",
        }}
      >
        *Untuk spesifikasi lengkap hubungi sales atau download Brosur.
      </p>
    </div>
  );
}

interface MmksiSpecTableProps {
  vehicleId: string;
}

export default function MmksiSpecTable({ vehicleId }: MmksiSpecTableProps) {
  const { actor, isFetching } = useActor(createActor);
  const { data, isLoading } = useQuery<VehicleSpecData | null>({
    queryKey: ["vehicleSpecs", vehicleId],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getVehicleSpecs(vehicleId);
      if ("err" in r) return null;
      return r.ok;
    },
    enabled: !!actor && !isFetching,
  });

  if (isLoading || !data) return null;
  if (!data.tabs || data.tabs.length === 0) return null;

  return (
    <div className="spec-wrap" data-ocid="mmksi_spec.table">
      <style>{SPEC_CSS}</style>
      <SpecHeaderBlock specData={data} />
    </div>
  );
}
