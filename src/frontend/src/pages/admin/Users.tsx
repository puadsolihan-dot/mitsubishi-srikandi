import { UserRole } from "@/backend";
import type { User } from "@/backend";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddUser,
  useDeleteUser,
  useListUsers,
  useUpdateUser,
  useWhoAmI,
} from "@/hooks/useQueries";
import {
  Copy,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.super_admin]: "Super Admin",
  [UserRole.admin]: "Admin",
};

const ROLE_COLORS: Record<UserRole, string> = {
  [UserRole.super_admin]: "bg-[#CC0000] text-white",
  [UserRole.admin]: "bg-[#0166C0] text-white",
};

function RoleBadge({ role }: { role: UserRole }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-semibold ${ROLE_COLORS[role]}`}
    >
      {ROLE_LABELS[role]}
    </span>
  );
}

function UserRow({
  user,
  index,
  onEdit,
  onDelete,
}: {
  user: User;
  index: number;
  onEdit: (u: User) => void;
  onDelete: (u: User) => void;
}) {
  const date = new Date(Number(user.createdAt) / 1_000_000);
  const dateStr = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const short = `${user.principalId.slice(0, 10)}...${user.principalId.slice(-8)}`;

  return (
    <tr
      className="border-b border-[#f0f0f0] hover:bg-[#fafafa]"
      data-ocid={`users.item.${index + 1}`}
    >
      <td className="px-4 py-3 text-xs font-mono text-[#555] max-w-xs">
        <div className="flex items-center gap-2">
          <span className="truncate" title={user.principalId}>
            {short}
          </span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(user.principalId);
              toast.success("Disalin!");
            }}
            className="text-[#aaa] hover:text-[#CC0000] flex-shrink-0"
            aria-label="Salin Principal ID"
          >
            <Copy className="w-3 h-3" />
          </button>
        </div>
      </td>
      <td className="px-4 py-3">
        <RoleBadge role={user.role} />
      </td>
      <td className="px-4 py-3 text-xs text-[#888]">{dateStr}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(user)}
            className="p-1.5 text-[#888] hover:text-[#0166C0] hover:bg-blue-50 transition-colors"
            aria-label="Edit role"
            data-ocid={`users.edit_button.${index + 1}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(user)}
            className="p-1.5 text-[#888] hover:text-[#CC0000] hover:bg-red-50 transition-colors"
            aria-label="Hapus user"
            data-ocid={`users.delete_button.${index + 1}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function AdminUsers() {
  const { data: users, isLoading } = useListUsers();
  const { data: whoAmI } = useWhoAmI();
  const addUser = useAddUser();
  const deleteUser = useDeleteUser();
  const updateUser = useUpdateUser();

  const [addOpen, setAddOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  const [principalId, setPrincipalId] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.admin);

  const handleAdd = async () => {
    if (!principalId.trim()) {
      toast.error("Principal ID wajib diisi");
      return;
    }
    try {
      await addUser.mutateAsync({ principalId: principalId.trim(), role });
      toast.success("Admin berhasil ditambahkan");
      setAddOpen(false);
      setPrincipalId("");
      setRole(UserRole.admin);
    } catch {
      toast.error("Gagal menambahkan admin");
    }
  };

  const handleEditSave = async () => {
    if (!editUser) return;
    try {
      await updateUser.mutateAsync({ id: editUser.id, role });
      toast.success("Role berhasil diperbarui");
      setEditUser(null);
    } catch {
      toast.error("Gagal memperbarui role");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteUser.mutateAsync(deleteTarget.id);
      toast.success("Admin berhasil dihapus");
      setDeleteTarget(null);
    } catch {
      toast.error("Gagal menghapus admin");
    }
  };

  const openEdit = (u: User) => {
    setEditUser(u);
    setRole(u.role);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#262729]">Admin Users</h1>
          <p className="text-sm text-[#888] mt-0.5">Kelola akses admin panel</p>
        </div>
        <Button
          onClick={() => {
            setPrincipalId("");
            setRole(UserRole.admin);
            setAddOpen(true);
          }}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          type="button"
          data-ocid="users.add_button"
        >
          <Plus className="w-4 h-4 mr-1" />
          Tambah Admin
        </Button>
      </div>

      {/* Stat Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5 border-l-4 border-[#CC0000]">
          <p className="text-xs text-[#888] uppercase tracking-wide font-medium">
            Total Users
          </p>
          {isLoading ? (
            <Skeleton className="h-7 w-12 mt-1" />
          ) : (
            <p className="text-2xl font-bold text-[#262729] mt-0.5">
              {users?.length ?? 0}
            </p>
          )}
        </div>
      </div>

      {/* whoAmI Debug Card */}
      <div className="bg-[#1a1c1e] p-5 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#CC0000] flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <UserIcon className="w-3.5 h-3.5 text-[#F6C20B]" />
              <span className="text-xs font-semibold text-[#F6C20B] uppercase tracking-wide">
                Identitas Caller (whoAmI)
              </span>
            </div>
            <p className="text-xs text-[#888] mb-1">
              Principal ID Anda saat ini:
            </p>
            <p className="text-xs font-mono text-[#e0e0e0] break-all leading-relaxed">
              {whoAmI ?? "Tidak tersedia"}
            </p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f9f9f9] border-b border-[#e5e7eb]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Principal ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Role
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Dibuat
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                [1, 2, 3].map((ri) => (
                  <tr key={ri}>
                    <td colSpan={4} className="px-4 py-3">
                      <Skeleton className="h-8 w-full" />
                    </td>
                  </tr>
                ))
              ) : users && users.length > 0 ? (
                users.map((user, i) => (
                  <UserRow
                    key={String(user.id)}
                    user={user}
                    index={i}
                    onEdit={openEdit}
                    onDelete={setDeleteTarget}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center"
                    data-ocid="users.empty_state"
                  >
                    <UserIcon className="w-10 h-10 text-[#ddd] mx-auto mb-2" />
                    <p className="text-sm text-[#aaa]">
                      Belum ada admin terdaftar
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          className="w-full max-w-5xl sm:max-w-5xl"
          data-ocid="users.dialog"
        >
          <DialogHeader>
            <DialogTitle>Tambah Admin User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label htmlFor="principalId">Principal ID</Label>
              <Input
                id="principalId"
                placeholder="xxxxx-xxxxx-xxxxx-xxxxx-xxx"
                value={principalId}
                onChange={(e) => setPrincipalId(e.target.value)}
                className="mt-1 font-mono text-sm"
                data-ocid="users.input"
              />
              <p className="text-xs text-[#aaa] mt-1">
                Masukkan Principal ID Internet Identity yang akan diberi akses
              </p>
            </div>
            <div>
              <Label htmlFor="roleSelect">Role</Label>
              <Select
                value={role}
                onValueChange={(v) => setRole(v as UserRole)}
              >
                <SelectTrigger
                  id="roleSelect"
                  className="mt-1"
                  data-ocid="users.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UserRole.super_admin}>
                    Super Admin
                  </SelectItem>
                  <SelectItem value={UserRole.admin}>Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setAddOpen(false)}
              type="button"
              data-ocid="users.cancel_button"
            >
              Batal
            </Button>
            <Button
              onClick={handleAdd}
              disabled={addUser.isPending}
              className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
              type="button"
              data-ocid="users.submit_button"
            >
              {addUser.isPending ? "Menyimpan..." : "Tambahkan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Role Dialog */}
      <Dialog
        open={!!editUser}
        onOpenChange={(o) => {
          if (!o) setEditUser(null);
        }}
      >
        <DialogContent
          className="w-full max-w-5xl sm:max-w-5xl"
          data-ocid="users.edit_dialog"
        >
          <DialogHeader>
            <DialogTitle>Edit Role Admin</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Principal ID</Label>
              <p className="mt-1 text-xs font-mono text-[#555] bg-[#f9f9f9] p-2 break-all">
                {editUser?.principalId}
              </p>
            </div>
            <div>
              <Label htmlFor="editRole">Role</Label>
              <Select
                value={role}
                onValueChange={(v) => setRole(v as UserRole)}
              >
                <SelectTrigger id="editRole" className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UserRole.super_admin}>
                    Super Admin
                  </SelectItem>
                  <SelectItem value={UserRole.admin}>Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setEditUser(null)}
              type="button"
              data-ocid="users.edit_cancel_button"
            >
              Batal
            </Button>
            <Button
              onClick={handleEditSave}
              disabled={updateUser.isPending}
              className="bg-[#0166C0] hover:bg-[#0155a0] text-white"
              type="button"
              data-ocid="users.edit_save_button"
            >
              {updateUser.isPending ? "Menyimpan..." : "Simpan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="users.confirm_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Admin?</AlertDialogTitle>
            <AlertDialogDescription>
              Principal{" "}
              <span className="font-mono text-xs">
                {deleteTarget?.principalId.slice(0, 12)}...
              </span>{" "}
              akan kehilangan akses admin. Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="users.cancel_button">
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
              data-ocid="users.confirm_button"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
