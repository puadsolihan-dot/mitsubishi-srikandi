import { d as useNavigate, u as useInternetIdentity, r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { B as Button } from "./button-B1km2g8v.js";
import { u as useWhoAmI, a as useIsCallerAdmin } from "./useQueries-BvY0ggKJ.js";
import { u as ue, $ as $e } from "./index-p-DJzLLc.js";
import { S as ShieldCheck, U as User } from "./user-ChkidhVs.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import "./utils-2v2HxlWs.js";
import "./backend-CjLMck42.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function AdminLogin() {
  const navigate = useNavigate();
  const { login, identity } = useInternetIdentity();
  const [checking, setChecking] = reactExports.useState(false);
  const [denied, setDenied] = reactExports.useState(false);
  const { data: whoAmI } = useWhoAmI();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const isLoggedIn = !!identity;
  reactExports.useEffect(() => {
    if (!isLoggedIn) {
      setDenied(false);
      return;
    }
    if (adminLoading) {
      setChecking(true);
      return;
    }
    setChecking(false);
    if (isAdmin) {
      ue.success("Login berhasil! Selamat datang.");
      navigate({ to: "/admin/dashboard" });
    } else {
      setDenied(true);
    }
  }, [isLoggedIn, isAdmin, adminLoading, navigate]);
  const handleLogin = async () => {
    try {
      await login();
    } catch {
      ue.error("Login gagal. Silakan coba lagi.");
    }
  };
  const principalShort = whoAmI ? `${whoAmI.slice(0, 8)}...${whoAmI.slice(-6)}` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex items-center justify-center bg-[#262729] p-4",
      "data-ocid": "admin.login_page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-[#CC0000] flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-8 h-8 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white text-2xl font-bold tracking-tight", children: "Admin Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#999] text-sm mt-1", children: "Mitsubishi Srikandi Subang" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 border border-[#e5e7eb] p-3 bg-[#f9f9f9]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-[#CC0000]" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#262729] uppercase tracking-wide", children: "Identitas Caller" })
              ] }),
              isLoggedIn && whoAmI ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#555] mb-1", children: "Principal ID:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-[#262729] break-all leading-relaxed", children: whoAmI }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#CC0000] mt-1 font-medium", children: "● Terhubung" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-[#999]", children: principalShort || "Belum login" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#aaa] mt-1", children: "● Tidak terhubung" })
              ] })
            ] }),
            denied && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-red-700", children: "Akses Ditolak" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-600 mt-0.5", children: "Principal Anda tidak memiliki akses admin. Hubungi Super Admin." })
              ] })
            ] }),
            !isLoggedIn ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full bg-[#CC0000] hover:bg-[#aa0000] text-white font-semibold h-11",
                onClick: handleLogin,
                type: "button",
                "data-ocid": "admin.login_button",
                children: "Masuk dengan Internet Identity"
              }
            ) : checking || adminLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin text-[#CC0000]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[#555]", children: "Memeriksa akses..." })
            ] }) : denied ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "w-full border-[#CC0000] text-[#CC0000] hover:bg-red-50 h-11",
                onClick: () => {
                  setDenied(false);
                  handleLogin();
                },
                type: "button",
                "data-ocid": "admin.retry_login_button",
                children: "Coba Akun Lain"
              }
            ) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-[#aaa] mt-4", children: "Hanya Internet Identity yang diizinkan" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-[#666] text-xs mt-6", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " Mitsubishi Srikandi Subang"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx($e, { richColors: true, position: "top-right" })
      ]
    }
  );
}
export {
  AdminLogin as default
};
