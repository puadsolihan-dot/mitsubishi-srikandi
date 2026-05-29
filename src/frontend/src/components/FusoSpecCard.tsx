import { createActor } from "@/backend";
import type { FusoSpecData } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";

const FUSO_SPEC_CSS = `
:root {
  --fuso-accent: #CC0000;
  --fuso-accent-light: rgba(204,0,0,0.08);
  --fuso-text-primary: #1a1a1a;
  --fuso-text-secondary: #555;
  --fuso-text-muted: #888;
  --fuso-border-light: #f0f0f0;
}
.spec-card {
  font-family: 'Inter', system-ui, sans-serif;
  color: var(--fuso-text-primary);
  padding: 24px 8px;
}
.spec-tab-bar {
  display: flex;
  overflow-x: auto;
  border-bottom: 2px solid #e5e5e5;
  margin-bottom: 16px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.spec-tab-bar::-webkit-scrollbar { display: none; }
.spec-tab-btn {
  padding: 14px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--fuso-text-secondary);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  margin-bottom: -2px;
  transition: color .2s, border-color .2s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.spec-tab-btn.active {
  color: var(--fuso-accent);
  border-bottom-color: var(--fuso-accent);
}
.spec-tab-content { display: none; }
.spec-tab-content.active { display: block; }
.spec-tab-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.spec-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font-size: 13px;
  color: var(--fuso-text-secondary);
  background: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.25s;
  flex-shrink: 0;
}
.spec-toggle-btn:hover { background: #ebebeb; }
.accordion-button:not(.collapsed) .icon-circle {
  background: var(--fuso-accent-light);
}
.accordion-button:not(.collapsed) .icon-circle i {
  color: var(--fuso-accent);
}
.icon-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  font-size: 14px;
  color: var(--fuso-text-secondary);
  transition: all 0.25s;
  flex-shrink: 0;
}
.spec-table {
  width: 100%;
  border-collapse: collapse;
}
.spec-table tr {
  border-bottom: 1px solid var(--fuso-border-light);
  transition: background 0.15s;
}
.spec-table tr:last-child { border-bottom: none; }
.spec-table tr:hover { background: var(--fuso-border-light); }
.spec-table th {
  text-align: left;
  font-weight: 500;
  font-size: 13px;
  color: var(--fuso-text-secondary);
  padding: 12px 16px 12px 0;
  white-space: nowrap;
  width: 45%;
}
.spec-table td {
  font-size: 13px;
  color: var(--fuso-text-muted);
  padding: 12px 8px 12px 0;
  white-space: nowrap;
  width: 15%;
}
.spec-table td:last-child {
  font-weight: 600;
  color: var(--fuso-text-primary);
  white-space: normal;
  width: 40%;
}
.spec-table td.colspan-full {
  font-weight: 600;
  color: var(--fuso-text-primary);
}
.price-tag {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}
.price-tag .currency {
  font-size: 16px;
  font-weight: 600;
  color: var(--fuso-accent);
}
.price-tag .amount {
  font-size: 22px;
  font-weight: 700;
  color: var(--fuso-accent);
  letter-spacing: -0.02em;
}
.price-note {
  font-size: 12px;
  color: var(--fuso-text-muted);
  margin-top: 6px;
  font-style: italic;
}
@media (max-width: 640px) {
  .spec-tab-btn { padding: 14px 12px; font-size: 13px; }
  .accordion-button { padding: 14px 16px !important; font-size: 14px !important; }
  .accordion-collapse .accordion-body { padding: 0 16px 16px 16px !important; }
  .icon-circle { display: none; }
  .spec-table th { font-size: 12px; padding: 10px 8px 10px 0; width: 50%; }
  .spec-table td { font-size: 12px; padding: 10px 6px 10px 0; }
}
`;

function formatPrice(numStr: string): string {
  const n = Number.parseInt(numStr, 10);
  if (Number.isNaN(n)) return numStr;
  return n.toLocaleString("id-ID");
}

function PriceCell({
  content,
  priceNote,
}: { content: string; priceNote: string }) {
  return (
    <>
      <span className="price-tag">
        <span className="currency">Rp </span>
        <span className="amount">{formatPrice(content)}</span>
      </span>
      {priceNote && <div className="price-note">{priceNote}</div>}
    </>
  );
}

type TabContentProps = {
  tabId: bigint;
  groups: FusoSpecData["tabs"][0]["groups"];
};

function FusoTabContent({ tabId, groups }: TabContentProps) {
  const sortedGroups = [...groups].sort(
    (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
  );
  const accordionId = `accordion-${tabId}`;
  const toggleBtnId = `toggleBtn-${tabId}`;
  const [allOpen, setAllOpen] = useState(false);
  const collapseRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Open default group on mount
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    const firstDefaultGroup = sortedGroups.find((g) => g.isDefaultOpen);
    if (firstDefaultGroup) {
      const el = collapseRefs.current[String(firstDefaultGroup.id)];
      if (el) el.classList.add("show");
    }
  }, []);

  function syncToggleLabel() {
    const allShown = sortedGroups.every((g) =>
      collapseRefs.current[String(g.id)]?.classList.contains("show"),
    );
    setAllOpen(allShown);
  }

  function handleToggleAll() {
    if (allOpen) {
      for (const g of sortedGroups) {
        const el = collapseRefs.current[String(g.id)];
        if (el) el.classList.remove("show");
      }
      setAllOpen(false);
    } else {
      for (const g of sortedGroups) {
        const el = collapseRefs.current[String(g.id)];
        if (el) el.classList.add("show");
      }
      setAllOpen(true);
    }
  }

  function handleGroupToggle(groupId: bigint) {
    const key = String(groupId);
    const el = collapseRefs.current[key];
    if (!el) return;
    const isShown = el.classList.contains("show");
    // Close all others (single-open accordion behavior)
    if (!isShown) {
      for (const g of sortedGroups) {
        const other = collapseRefs.current[String(g.id)];
        if (other && String(g.id) !== key) other.classList.remove("show");
      }
    }
    el.classList.toggle("show", !isShown);
    setTimeout(syncToggleLabel, 0);
  }

  return (
    <div>
      <div className="spec-tab-header">
        <div />
        <button
          type="button"
          id={toggleBtnId}
          className="spec-toggle-btn"
          onClick={handleToggleAll}
          data-ocid={`fuso_spec.toggle_all.${tabId}`}
        >
          {allOpen ? (
            <>
              <i className="fas fa-compress" />
              Tutup Semua
            </>
          ) : (
            <>
              <i className="fas fa-expand" />
              Buka Semua
            </>
          )}
        </button>
      </div>
      <div className="accordion accordion-flush" id={accordionId}>
        {sortedGroups.map((group, gIdx) => {
          const groupKey = String(group.id);
          const isFirstDefault = group.isDefaultOpen && gIdx === 0;
          const headerId = `group-h-${group.id}`;
          const collapseId = `group-c-${group.id}`;

          return (
            <div
              key={groupKey}
              className="accordion-item"
              data-ocid={`fuso_spec.group.${gIdx + 1}`}
            >
              <h2 className="accordion-header" id={headerId}>
                <button
                  type="button"
                  className={`accordion-button${isFirstDefault ? "" : " collapsed"}`}
                  onClick={() => handleGroupToggle(group.id)}
                  aria-expanded={isFirstDefault ? "true" : "false"}
                  aria-controls={collapseId}
                >
                  {group.groupIcon && (
                    <span className="icon-circle">
                      <i className={group.groupIcon} />
                    </span>
                  )}
                  {group.groupLabel}
                </button>
              </h2>
              <div
                id={collapseId}
                ref={(el) => {
                  collapseRefs.current[groupKey] = el;
                }}
                className={`accordion-collapse collapse${isFirstDefault ? " show" : ""}`}
                aria-labelledby={headerId}
              >
                <div className="accordion-body">
                  <table className="spec-table">
                    <tbody>
                      {[...group.rows]
                        .sort(
                          (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
                        )
                        .map((row) => {
                          const sortedCells = [...row.cells].sort(
                            (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
                          );
                          const labelCell = sortedCells.find(
                            (c) => c.cellType === "label",
                          );
                          const unitCell = sortedCells.find(
                            (c) => c.cellType === "unit",
                          );
                          const valueCell = sortedCells.find(
                            (c) => c.cellType === "value",
                          );

                          if (row.rowType === "merged") {
                            return (
                              <tr key={String(row.id)}>
                                <td colSpan={3} className="colspan-full">
                                  {valueCell?.isPrice ? (
                                    <PriceCell
                                      content={valueCell.cellContent}
                                      priceNote={valueCell.priceNote}
                                    />
                                  ) : (
                                    (valueCell?.cellContent ?? "")
                                  )}
                                </td>
                              </tr>
                            );
                          }

                          return (
                            <tr key={String(row.id)}>
                              <th>{labelCell?.cellContent ?? ""}</th>
                              <td>{unitCell?.cellContent ?? ""}</td>
                              <td>
                                {valueCell?.isPrice ? (
                                  <PriceCell
                                    content={valueCell.cellContent}
                                    priceNote={valueCell.priceNote}
                                  />
                                ) : (
                                  (valueCell?.cellContent ?? "")
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface FusoSpecCardProps {
  vehicleId: bigint;
}

export default function FusoSpecCard({ vehicleId }: FusoSpecCardProps) {
  const { actor, isFetching } = useActor(createActor);
  const { data, isLoading } = useQuery<FusoSpecData | null>({
    queryKey: ["fusoSpecData", vehicleId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getFusoSpecs(vehicleId);
      return r;
    },
    enabled: !!actor && !isFetching,
  });

  // Hooks must be at top level — compute sortedTabs before early returns
  const sortedTabs = data?.tabs
    ? [...data.tabs].sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
    : [];
  const [activeTabId, setActiveTabId] = useState<bigint | null>(null);

  // Sync activeTabId when data loads
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    if (sortedTabs.length > 0 && activeTabId === null) {
      setActiveTabId(sortedTabs[0].id);
    }
  }, [sortedTabs.length, activeTabId]);

  if (isLoading || !data) return null;
  if (!data.tabs || data.tabs.length === 0) return null;

  const effectiveTabId = activeTabId ?? sortedTabs[0].id;

  return (
    <div className="spec-card" data-ocid="fuso_spec.card">
      <style>{FUSO_SPEC_CSS}</style>
      {/* Tab bar */}
      <div className="spec-tab-bar" data-ocid="fuso_spec.tab_bar">
        {sortedTabs.map((tab) => (
          <button
            key={String(tab.id)}
            type="button"
            className={`spec-tab-btn${effectiveTabId === tab.id ? " active" : ""}`}
            onClick={() => setActiveTabId(tab.id)}
            data-ocid={`fuso_spec.tab.${tab.id}`}
          >
            {tab.tabIcon && <i className={tab.tabIcon} />}
            {tab.tabLabel}
          </button>
        ))}
      </div>
      {/* Tab contents */}
      {sortedTabs.map((tab) => (
        <div
          key={String(tab.id)}
          className={`spec-tab-content${effectiveTabId === tab.id ? " active" : ""}`}
          id={`tab-${tab.id}`}
          data-ocid={`fuso_spec.tab_content.${tab.id}`}
        >
          <FusoTabContent tabId={tab.id} groups={tab.groups} />
        </div>
      ))}
    </div>
  );
}
