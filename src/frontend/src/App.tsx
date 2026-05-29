import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import React, { Suspense } from "react";

// ── Layouts ─────────────────────────────────────────────────────────────────
const PublicLayout = React.lazy(() =>
  import("./layouts/PublicLayout").then((m) => ({ default: m.PublicLayout })),
);
const AdminLayout = React.lazy(() =>
  import("./components/admin/AdminLayout").then((m) => ({
    default: m.AdminLayout,
  })),
);

// ── Public Pages ─────────────────────────────────────────────────────────────
const Home = React.lazy(() => import("./pages/public/Home"));
const MmksiCatalog = React.lazy(() => import("./pages/public/MmksiCatalog"));
const MmksiDetail = React.lazy(() => import("./pages/public/MmksiDetail"));
const FusoCategory = React.lazy(() => import("./pages/public/FusoCategory"));
const FusoCatalog = React.lazy(() => import("./pages/public/FusoCatalog"));
const FusoDetail = React.lazy(() => import("./pages/public/FusoDetail"));
const Promo = React.lazy(() => import("./pages/public/Promo"));
const PromoDetail = React.lazy(() => import("./pages/public/PromoDetail"));
const Testimoni = React.lazy(() => import("./pages/public/Testimoni"));
const SimulasiKredit = React.lazy(
  () => import("./pages/public/SimulasiKredit"),
);
const Blog = React.lazy(() => import("./pages/public/Blog"));
const BlogDetail = React.lazy(() => import("./pages/public/BlogDetail"));
const Kontak = React.lazy(() => import("./pages/public/Kontak"));
const Search = React.lazy(() => import("./pages/public/Search"));

// ── Admin Pages ──────────────────────────────────────────────────────────────
const AdminLogin = React.lazy(() => import("./pages/admin/Login"));
const Dashboard = React.lazy(() => import("./pages/admin/Dashboard"));
const AdminUsers = React.lazy(() => import("./pages/admin/Users"));
const MmksiAdmin = React.lazy(() => import("./pages/admin/MmksiAdmin"));
const FusoAdmin = React.lazy(() => import("./pages/admin/FusoAdmin"));
const PromoAdmin = React.lazy(() => import("./pages/admin/PromoAdmin"));
const TestimoniAdmin = React.lazy(() => import("./pages/admin/TestimoniAdmin"));
const BlogAdmin = React.lazy(() => import("./pages/admin/BlogAdmin"));
const MediaAdmin = React.lazy(() => import("./pages/admin/MediaAdmin"));
const LeadsAdmin = React.lazy(() => import("./pages/admin/LeadsAdmin"));
const SimulasiAdmin = React.lazy(() => import("./pages/admin/SimulasiAdmin"));
const StatisticAdmin = React.lazy(() => import("./pages/admin/StatisticAdmin"));
const PengaturanAdmin = React.lazy(
  () => import("./pages/admin/PengaturanAdmin"),
);
const MmksiVehicleSpec = React.lazy(
  () => import("./pages/admin/MmksiVehicleSpec"),
);
const FusoVehicleSpec = React.lazy(
  () => import("./pages/admin/FusoVehicleSpec"),
);

// ── Loading Fallback ─────────────────────────────────────────────────────────
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-spin w-10 h-10 border-4 border-[#CC0000] border-t-transparent rounded-full" />
  </div>
);

const withSuspense =
  (Component: React.LazyExoticComponent<() => React.ReactElement>) => () => (
    <Suspense fallback={<LoadingFallback />}>
      <Component />
    </Suspense>
  );

// ── Routes ───────────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <Outlet />
    </Suspense>
  ),
});

// Redirect /admin to /admin/login
const adminIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  beforeLoad: () => {
    throw redirect({ to: "/admin/login" });
  },
  component: () => null,
});

// ── Public Layout ─────────────────────────────────────────────────────────────
const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public-layout",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <PublicLayout />
    </Suspense>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/",
  component: withSuspense(Home),
});
const mmksiRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/mmksi",
  component: withSuspense(MmksiCatalog),
});
const mmksiDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/mmksi/$slug",
  component: withSuspense(MmksiDetail),
});
const fusoRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/fuso",
  component: withSuspense(FusoCategory),
});
const fusoLightDutyRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/fuso/light-duty",
  component: withSuspense(FusoCatalog),
});
const fusoMediumDutyRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/fuso/medium-duty",
  component: withSuspense(FusoCatalog),
});
const fusoTractorHeadRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/fuso/tractor-head",
  component: withSuspense(FusoCatalog),
});
const fusoDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/fuso/$category/$slug",
  component: withSuspense(FusoDetail),
});
const promoRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/promo",
  component: withSuspense(Promo),
});
const promoDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/promo/$slug",
  component: withSuspense(PromoDetail),
});
const testimoniRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/testimoni",
  component: withSuspense(Testimoni),
});
const simulasiRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/simulasi-kredit",
  component: withSuspense(SimulasiKredit),
});
const blogRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/blog",
  component: withSuspense(Blog),
});
const blogDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/blog/$slug",
  component: withSuspense(BlogDetail),
});
const kontakRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/kontak",
  component: withSuspense(Kontak),
});
const searchRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/search",
  component: withSuspense(Search),
});

// ── Admin Layout ──────────────────────────────────────────────────────────────
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-layout",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <AdminLayout />
    </Suspense>
  ),
});

const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/login",
  component: withSuspense(AdminLogin),
});
const adminDashboardRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/dashboard",
  component: withSuspense(Dashboard),
});
const adminUsersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/users",
  component: withSuspense(AdminUsers),
});
const adminMmksiRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/mmksi",
  component: withSuspense(MmksiAdmin),
});
const adminFusoRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/fuso",
  component: withSuspense(FusoAdmin),
});
const adminPromoRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/promo",
  component: withSuspense(PromoAdmin),
});
const adminTestimoniRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/testimoni",
  component: withSuspense(TestimoniAdmin),
});
const adminBlogRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/blog",
  component: withSuspense(BlogAdmin),
});
const adminMediaRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/media",
  component: withSuspense(MediaAdmin),
});
const adminLeadsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/leads",
  component: withSuspense(LeadsAdmin),
});
const adminSimulasiRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/simulasi",
  component: withSuspense(SimulasiAdmin),
});
const adminStatisticRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/statistic",
  component: withSuspense(StatisticAdmin),
});
const adminPengaturanRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/pengaturan",
  component: withSuspense(PengaturanAdmin),
});
const adminMmksiSpecRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/mmksi/specs/$vehicleId",
  component: withSuspense(MmksiVehicleSpec),
});
const adminFusoSpecRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/fuso/specs/$vehicleId",
  component: withSuspense(FusoVehicleSpec),
});

// ── Router Tree ───────────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([
  adminIndexRoute,
  publicLayoutRoute.addChildren([
    homeRoute,
    mmksiRoute,
    mmksiDetailRoute,
    fusoRoute,
    fusoLightDutyRoute,
    fusoMediumDutyRoute,
    fusoTractorHeadRoute,
    fusoDetailRoute,
    promoRoute,
    promoDetailRoute,
    testimoniRoute,
    simulasiRoute,
    blogRoute,
    blogDetailRoute,
    kontakRoute,
    searchRoute,
  ]),
  adminLoginRoute,
  adminLayoutRoute.addChildren([
    adminDashboardRoute,
    adminUsersRoute,
    adminMmksiRoute,
    adminFusoRoute,
    adminPromoRoute,
    adminTestimoniRoute,
    adminBlogRoute,
    adminMediaRoute,
    adminLeadsRoute,
    adminSimulasiRoute,
    adminStatisticRoute,
    adminPengaturanRoute,
    adminMmksiSpecRoute,
    adminFusoSpecRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
