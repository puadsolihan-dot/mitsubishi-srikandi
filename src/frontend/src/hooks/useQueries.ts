import { createActor } from "@/backend";
import type { UserRole } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Auth / Users ─────────────────────────────────────────────────────────────

export function useWhoAmI() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["whoAmI"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getCallerPrincipal();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      principalId,
      role,
    }: { principalId: string; role: UserRole }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addUser(principalId, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useDeleteUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteUser(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useUpdateUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }: { id: bigint; role: UserRole }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateUser(id, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export function useVisitorStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["visitorStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getVisitorStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrendData(days: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["trendData", days],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendData(BigInt(days));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEventStats(type: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["eventStats", type],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return BigInt(0); // getEventStats not in contract, return 0
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Leads ────────────────────────────────────────────────────────────────────

export function useListLeads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Media ────────────────────────────────────────────────────────────────────

export function useListMediaAssets() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mediaAssets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMediaAssets();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── MMKSI Products ───────────────────────────────────────────────────────────

export function useListMmksiProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMmksiProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Fuso Products ────────────────────────────────────────────────────────────

export function useListFusoProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fusoProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFusoProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export function useListBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}
