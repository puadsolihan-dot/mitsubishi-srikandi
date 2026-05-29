import { u as useActor, a as useQuery, d as useMutation, c as createActor } from "./backend-CjLMck42.js";
import { e as useQueryClient } from "./index-CCHKn2xg.js";
function useWhoAmI() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["whoAmI"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getCallerPrincipal();
    },
    enabled: !!actor && !isFetching
  });
}
function useIsCallerAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching
  });
}
function useListUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      principalId,
      role
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addUser(principalId, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] })
  });
}
function useDeleteUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteUser(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] })
  });
}
function useUpdateUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateUser(id, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] })
  });
}
function useVisitorStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["visitorStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getVisitorStats();
    },
    enabled: !!actor && !isFetching
  });
}
function useTrendData(days) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["trendData", days],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendData(BigInt(days));
    },
    enabled: !!actor && !isFetching
  });
}
function useListLeads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeads();
    },
    enabled: !!actor && !isFetching
  });
}
function useListMediaAssets() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mediaAssets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMediaAssets();
    },
    enabled: !!actor && !isFetching
  });
}
function useListMmksiProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMmksiProducts();
    },
    enabled: !!actor && !isFetching
  });
}
function useListFusoProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fusoProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFusoProducts();
    },
    enabled: !!actor && !isFetching
  });
}
function useListBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogPosts();
    },
    enabled: !!actor && !isFetching
  });
}
export {
  useIsCallerAdmin as a,
  useListMmksiProducts as b,
  useListFusoProducts as c,
  useListBlogPosts as d,
  useListLeads as e,
  useListMediaAssets as f,
  useVisitorStats as g,
  useTrendData as h,
  useListUsers as i,
  useAddUser as j,
  useDeleteUser as k,
  useUpdateUser as l,
  useWhoAmI as u
};
