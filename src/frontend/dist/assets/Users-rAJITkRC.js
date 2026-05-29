import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { U as UserRole } from "./backend-CjLMck42.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-CcR7Yuas.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dm2qZcaE.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { i as useListUsers, u as useWhoAmI, j as useAddUser, k as useDeleteUser, l as useUpdateUser } from "./useQueries-BvY0ggKJ.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { S as ShieldCheck, U as User } from "./user-ChkidhVs.js";
import { C as Copy } from "./copy-C5JFC6ck.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import "./index-BZtuJiVm.js";
import "./utils-2v2HxlWs.js";
import "./x-DbQKukdp.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./index-tug3g4qO.js";
import "./chevron-down-C9uTp7BJ.js";
import "./check-Dn-kuPRO.js";
import "./chevron-up-Cp7J4rVk.js";
const ROLE_LABELS = {
  [UserRole.super_admin]: "Super Admin",
  [UserRole.admin]: "Admin"
};
const ROLE_COLORS = {
  [UserRole.super_admin]: "bg-[#CC0000] text-white",
  [UserRole.admin]: "bg-[#0166C0] text-white"
};
function RoleBadge({ role }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-block px-2 py-0.5 text-xs font-semibold ${ROLE_COLORS[role]}`,
      children: ROLE_LABELS[role]
    }
  );
}
function UserRow({
  user,
  index,
  onEdit,
  onDelete
}) {
  const date = new Date(Number(user.createdAt) / 1e6);
  const dateStr = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  const short = `${user.principalId.slice(0, 10)}...${user.principalId.slice(-8)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-[#f0f0f0] hover:bg-[#fafafa]",
      "data-ocid": `users.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs font-mono text-[#555] max-w-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", title: user.principalId, children: short }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                navigator.clipboard.writeText(user.principalId);
                ue.success("Disalin!");
              },
              className: "text-[#aaa] hover:text-[#CC0000] flex-shrink-0",
              "aria-label": "Salin Principal ID",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3 h-3" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: user.role }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-[#888]", children: dateStr }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onEdit(user),
              className: "p-1.5 text-[#888] hover:text-[#0166C0] hover:bg-blue-50 transition-colors",
              "aria-label": "Edit role",
              "data-ocid": `users.edit_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onDelete(user),
              className: "p-1.5 text-[#888] hover:text-[#CC0000] hover:bg-red-50 transition-colors",
              "aria-label": "Hapus user",
              "data-ocid": `users.delete_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }) })
      ]
    }
  );
}
function AdminUsers() {
  const { data: users, isLoading } = useListUsers();
  const { data: whoAmI } = useWhoAmI();
  const addUser = useAddUser();
  const deleteUser = useDeleteUser();
  const updateUser = useUpdateUser();
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editUser, setEditUser] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [principalId, setPrincipalId] = reactExports.useState("");
  const [role, setRole] = reactExports.useState(UserRole.admin);
  const handleAdd = async () => {
    if (!principalId.trim()) {
      ue.error("Principal ID wajib diisi");
      return;
    }
    try {
      await addUser.mutateAsync({ principalId: principalId.trim(), role });
      ue.success("Admin berhasil ditambahkan");
      setAddOpen(false);
      setPrincipalId("");
      setRole(UserRole.admin);
    } catch {
      ue.error("Gagal menambahkan admin");
    }
  };
  const handleEditSave = async () => {
    if (!editUser) return;
    try {
      await updateUser.mutateAsync({ id: editUser.id, role });
      ue.success("Role berhasil diperbarui");
      setEditUser(null);
    } catch {
      ue.error("Gagal memperbarui role");
    }
  };
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteUser.mutateAsync(deleteTarget.id);
      ue.success("Admin berhasil dihapus");
      setDeleteTarget(null);
    } catch {
      ue.error("Gagal menghapus admin");
    }
  };
  const openEdit = (u) => {
    setEditUser(u);
    setRole(u.role);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-[#262729]", children: "Admin Users" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#888] mt-0.5", children: "Kelola akses admin panel" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            setPrincipalId("");
            setRole(UserRole.admin);
            setAddOpen(true);
          },
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          type: "button",
          "data-ocid": "users.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
            "Tambah Admin"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-5 border-l-4 border-[#CC0000]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#888] uppercase tracking-wide font-medium", children: "Total Users" }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-12 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-[#262729] mt-0.5", children: (users == null ? void 0 : users.length) ?? 0 })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1a1c1e] p-5 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-[#CC0000] flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-[#F6C20B]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#F6C20B] uppercase tracking-wide", children: "Identitas Caller (whoAmI)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#888] mb-1", children: "Principal ID Anda saat ini:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-[#e0e0e0] break-all leading-relaxed", children: whoAmI ?? "Tidak tersedia" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-[#f9f9f9] border-b border-[#e5e7eb]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Principal ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Dibuat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? [1, 2, 3].map((ri) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }) }) }, ri)) : users && users.length > 0 ? users.map((user, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        UserRow,
        {
          user,
          index: i,
          onEdit: openEdit,
          onDelete: setDeleteTarget
        },
        String(user.id)
      )) : /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "td",
        {
          colSpan: 4,
          className: "px-4 py-10 text-center",
          "data-ocid": "users.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-10 h-10 text-[#ddd] mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#aaa]", children: "Belum ada admin terdaftar" })
          ]
        }
      ) }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: addOpen, onOpenChange: setAddOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "w-full max-w-5xl sm:max-w-5xl",
        "data-ocid": "users.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Tambah Admin User" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "principalId", children: "Principal ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "principalId",
                  placeholder: "xxxxx-xxxxx-xxxxx-xxxxx-xxx",
                  value: principalId,
                  onChange: (e) => setPrincipalId(e.target.value),
                  className: "mt-1 font-mono text-sm",
                  "data-ocid": "users.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#aaa] mt-1", children: "Masukkan Principal ID Internet Identity yang akan diberi akses" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "roleSelect", children: "Role" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: role,
                  onValueChange: (v) => setRole(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "roleSelect",
                        className: "mt-1",
                        "data-ocid": "users.select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.super_admin, children: "Super Admin" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.admin, children: "Admin" })
                    ] })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setAddOpen(false),
                type: "button",
                "data-ocid": "users.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleAdd,
                disabled: addUser.isPending,
                className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
                type: "button",
                "data-ocid": "users.submit_button",
                children: addUser.isPending ? "Menyimpan..." : "Tambahkan"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!editUser,
        onOpenChange: (o) => {
          if (!o) setEditUser(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "w-full max-w-5xl sm:max-w-5xl",
            "data-ocid": "users.edit_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Edit Role Admin" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Principal ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs font-mono text-[#555] bg-[#f9f9f9] p-2 break-all", children: editUser == null ? void 0 : editUser.principalId })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "editRole", children: "Role" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: role,
                      onValueChange: (v) => setRole(v),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "editRole", className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.super_admin, children: "Super Admin" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.admin, children: "Admin" })
                        ] })
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setEditUser(null),
                    type: "button",
                    "data-ocid": "users.edit_cancel_button",
                    children: "Batal"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: handleEditSave,
                    disabled: updateUser.isPending,
                    className: "bg-[#0166C0] hover:bg-[#0155a0] text-white",
                    type: "button",
                    "data-ocid": "users.edit_save_button",
                    children: updateUser.isPending ? "Menyimpan..." : "Simpan"
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => {
          if (!o) setDeleteTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "users.confirm_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Hapus Admin?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Principal",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs", children: [
                deleteTarget == null ? void 0 : deleteTarget.principalId.slice(0, 12),
                "..."
              ] }),
              " ",
              "akan kehilangan akses admin. Tindakan ini tidak dapat dibatalkan."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "users.cancel_button", children: "Batal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
                "data-ocid": "users.confirm_button",
                children: "Hapus"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminUsers as default
};
