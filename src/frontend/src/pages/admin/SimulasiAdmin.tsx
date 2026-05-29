import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddCreditRequirement,
  useCreditRequirements,
  useCreditSettings,
  useDeleteCreditRequirement,
  useUpdateCreditRequirement,
  useUpdateCreditSettings,
} from "@/hooks/useBackend";
import { ChevronDown, ChevronUp, Plus, Save, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface RequirementDraft {
  id: bigint;
  title: string;
  items: string[];
  expanded: boolean;
}

export default function SimulasiAdmin() {
  const { data: settings, isLoading: loadingSettings } = useCreditSettings();
  const { data: requirements = [], isLoading: loadingReqs } =
    useCreditRequirements();
  const updateSettings = useUpdateCreditSettings();
  const addReq = useAddCreditRequirement();
  const updateReq = useUpdateCreditRequirement();
  const deleteReq = useDeleteCreditRequirement();

  const [adminFee, setAdminFee] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [insuranceRate, setInsuranceRate] = useState("");
  const [provisionRate, setProvisionRate] = useState("");
  const [footnotes, setFootnotes] = useState<string[]>([]);
  const [reqs, setReqs] = useState<RequirementDraft[]>([]);
  const [newReqTitle, setNewReqTitle] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setAdminFee(Number(settings.adminFee).toString());
      setInterestRate(settings.interestRate.toString());
      setInsuranceRate(settings.insuranceRate.toString());
      setProvisionRate(settings.provisionRate.toString());
      setFootnotes(settings.footnotes.length > 0 ? settings.footnotes : [""]);
    }
  }, [settings]);

  useEffect(() => {
    if (requirements.length > 0) {
      setReqs(
        requirements.map((r) => ({
          id: r.id,
          title: r.title,
          items: r.items.length > 0 ? r.items : [""],
          expanded: true,
        })),
      );
    }
  }, [requirements]);

  async function handleSaveSettings() {
    setSaving(true);
    try {
      await updateSettings.mutateAsync({
        adminFee: BigInt(Math.round(Number.parseFloat(adminFee) || 0)),
        interestRate: Number.parseFloat(interestRate) || 0,
        insuranceRate: Number.parseFloat(insuranceRate) || 0,
        provisionRate: Number.parseFloat(provisionRate) || 0,
        footnotes: footnotes.filter((f) => f.trim() !== ""),
      });
      for (const req of reqs) {
        await updateReq.mutateAsync({
          id: req.id,
          title: req.title,
          items: req.items.filter((i) => i.trim() !== ""),
        });
      }
      toast.success("Pengaturan simulasi berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan pengaturan");
    } finally {
      setSaving(false);
    }
  }

  async function handleAddRequirement() {
    if (!newReqTitle.trim()) return;
    try {
      const result = await addReq.mutateAsync({
        title: newReqTitle.trim(),
        items: [""],
      });
      setReqs((prev) => [
        ...prev,
        { id: result.id, title: result.title, items: [""], expanded: true },
      ]);
      setNewReqTitle("");
      toast.success("Persyaratan baru ditambahkan");
    } catch {
      toast.error("Gagal menambah persyaratan");
    }
  }

  async function handleDeleteRequirement(id: bigint) {
    try {
      await deleteReq.mutateAsync(id);
      setReqs((prev) => prev.filter((r) => r.id !== id));
      toast.success("Persyaratan dihapus");
    } catch {
      toast.error("Gagal menghapus persyaratan");
    }
  }

  const isLoading = loadingSettings || loadingReqs;

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-display">
            Pengaturan Simulasi Kredit
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola biaya kredit, footnote, dan persyaratan
          </p>
        </div>
        <Button
          type="button"
          onClick={handleSaveSettings}
          disabled={saving || isLoading}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          data-ocid="simulasi.save_button"
        >
          <Save className="w-4 h-4 mr-2" />
          {saving ? "Menyimpan..." : "Simpan Semua"}
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Skeleton key={n} className="h-12 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <section className="bg-card border border-border p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Biaya Kredit</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="adminFee">Biaya Administrasi (Rp)</Label>
                <Input
                  id="adminFee"
                  type="number"
                  value={adminFee}
                  onChange={(e) => setAdminFee(e.target.value)}
                  placeholder="500000"
                  data-ocid="simulasi.admin_fee.input"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="interestRate">Bunga per Tahun (%)</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  placeholder="6.5"
                  data-ocid="simulasi.interest_rate.input"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="insuranceRate">Asuransi (% dari OTR)</Label>
                <Input
                  id="insuranceRate"
                  type="number"
                  step="0.1"
                  value={insuranceRate}
                  onChange={(e) => setInsuranceRate(e.target.value)}
                  placeholder="2.5"
                  data-ocid="simulasi.insurance_rate.input"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="provisionRate">Provisi (% dari OTR)</Label>
                <Input
                  id="provisionRate"
                  type="number"
                  step="0.1"
                  value={provisionRate}
                  onChange={(e) => setProvisionRate(e.target.value)}
                  placeholder="1.0"
                  data-ocid="simulasi.provision_rate.input"
                />
              </div>
            </div>
          </section>

          <section className="bg-card border border-border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Catatan Kaki</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFootnotes((prev) => [...prev, ""])}
                data-ocid="simulasi.add_footnote.button"
              >
                <Plus className="w-4 h-4 mr-1" /> Tambah Baris
              </Button>
            </div>
            <div className="space-y-2">
              {footnotes.map((note, idx) => (
                <div
                  key={`fn-${idx}-${note.substring(0, 6)}`}
                  className="flex gap-2"
                >
                  <Input
                    value={note}
                    onChange={(e) => {
                      const u = [...footnotes];
                      u[idx] = e.target.value;
                      setFootnotes(u);
                    }}
                    placeholder={`Catatan ${idx + 1}`}
                    data-ocid={`simulasi.footnote.input.${idx + 1}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setFootnotes((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="text-destructive hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {footnotes.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Belum ada catatan kaki.
                </p>
              )}
            </div>
          </section>

          <section className="bg-card border border-border p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Persyaratan Kredit</h2>
            <div className="flex gap-2 mb-4">
              <Input
                value={newReqTitle}
                onChange={(e) => setNewReqTitle(e.target.value)}
                placeholder="Judul persyaratan baru..."
                onKeyDown={(e) => e.key === "Enter" && handleAddRequirement()}
                data-ocid="simulasi.new_req.input"
              />
              <Button
                type="button"
                onClick={handleAddRequirement}
                disabled={!newReqTitle.trim() || addReq.isPending}
                data-ocid="simulasi.add_req.button"
              >
                <Plus className="w-4 h-4 mr-1" /> Tambah
              </Button>
            </div>
            <div className="space-y-3">
              {reqs.map((req, rIdx) => (
                <div
                  key={req.id.toString()}
                  className="border border-border"
                  data-ocid={`simulasi.req.item.${rIdx + 1}`}
                >
                  <div className="flex items-center gap-2 p-3 bg-muted/30">
                    <Input
                      value={req.title}
                      onChange={(e) =>
                        setReqs((prev) =>
                          prev.map((r, i) =>
                            i === rIdx ? { ...r, title: e.target.value } : r,
                          ),
                        )
                      }
                      className="font-semibold"
                      data-ocid={`simulasi.req.title.${rIdx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setReqs((prev) =>
                          prev.map((r, i) =>
                            i === rIdx ? { ...r, expanded: !r.expanded } : r,
                          ),
                        )
                      }
                      className="p-1 hover:bg-muted rounded transition-colors"
                    >
                      {req.expanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDeleteRequirement(req.id)}
                      data-ocid={`simulasi.req.delete_button.${rIdx + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  {req.expanded && (
                    <div className="p-3 space-y-2">
                      {req.items.map((item, iIdx) => (
                        <div
                          key={`item-${iIdx}-${item.substring(0, 6)}`}
                          className="flex gap-2"
                        >
                          <Input
                            value={item}
                            onChange={(e) =>
                              setReqs((prev) =>
                                prev.map((r, ri) =>
                                  ri === rIdx
                                    ? {
                                        ...r,
                                        items: r.items.map((it, ii) =>
                                          ii === iIdx ? e.target.value : it,
                                        ),
                                      }
                                    : r,
                                ),
                              )
                            }
                            placeholder={`Item ${iIdx + 1}`}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() =>
                              setReqs((prev) =>
                                prev.map((r, ri) =>
                                  ri === rIdx
                                    ? {
                                        ...r,
                                        items: r.items.filter(
                                          (_, ii) => ii !== iIdx,
                                        ),
                                      }
                                    : r,
                                ),
                              )
                            }
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setReqs((prev) =>
                            prev.map((r, ri) =>
                              ri === rIdx
                                ? { ...r, items: [...r.items, ""] }
                                : r,
                            ),
                          )
                        }
                      >
                        <Plus className="w-3 h-3 mr-1" /> Tambah Item
                      </Button>
                    </div>
                  )}
                </div>
              ))}
              {reqs.length === 0 && (
                <div
                  className="py-8 text-center text-muted-foreground"
                  data-ocid="simulasi.reqs.empty_state"
                >
                  Belum ada persyaratan kredit.
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
