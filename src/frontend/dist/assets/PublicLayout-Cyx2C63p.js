import { r as reactExports, j as jsxRuntimeExports, L as Link, O as Outlet } from "./index-CCHKn2xg.js";
import { u as useSiteSettings, a as useSocialLinks, b as useVisitorStats, c as useTrackPageView } from "./useBackend-iwgN5fY8.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-CisoqdVY.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { S as Star } from "./star-Dj4VfvHe.js";
import { T as Tag } from "./tag-C_E-oeDz.js";
import { B as BookOpen } from "./book-open-BIThnwoo.js";
import { C as Calculator } from "./calculator-Cf5vetqz.js";
import { P as Phone } from "./phone-D_sduSPv.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
import { M as MessageCircle } from "./message-circle-BZsLFikd.js";
import { X } from "./x-DbQKukdp.js";
import { M as Menu, u as useLocation } from "./menu-BBph4Frz.js";
import { S as SocialPlatform } from "./backend-CjLMck42.js";
import { f as formatCompact } from "./formatters-DeOyLkql.js";
import { S as SiX, a as SiTiktok, b as SiYoutube, c as SiInstagram, d as SiFacebook } from "./index-8qYZp9nX.js";
import { M as Mail, a as MapPin } from "./map-pin-fKG1ZIru.js";
import { C as Clock } from "./clock-DjkDoMnN.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { S as Search } from "./search-DdKdCuj0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$1);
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
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
];
const Package = createLucideIcon("package", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const MENU_ITEMS = [
  { label: "Beranda", to: "/", icon: House },
  { label: "Testimoni", to: "/testimoni", icon: Star },
  {
    label: "Produk Mitsubishi",
    icon: Package,
    children: [
      { label: "Semua Model MMKSI", to: "/mmksi" },
      { label: "Passenger Cars", to: "/mmksi?cat=passenger" },
      { label: "Commercial", to: "/mmksi?cat=commercial" }
    ]
  },
  {
    label: "Produk Fuso",
    icon: Package,
    children: [
      { label: "Light Duty", to: "/fuso/light-duty" },
      { label: "Medium Duty", to: "/fuso/medium-duty" },
      { label: "Tractor Head", to: "/fuso/tractor-head" }
    ]
  },
  { label: "Promo", to: "/promo", icon: Tag },
  { label: "Blog", to: "/blog", icon: BookOpen },
  { label: "Simulasi Kredit", to: "/simulasi-kredit", icon: Calculator },
  { label: "Kontak", to: "/kontak", icon: Phone }
];
function useScrollDirection() {
  const [visible, setVisible] = reactExports.useState(true);
  const lastY = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < lastY.current || y < 80);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return visible;
}
function BottomBar() {
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const [openSection, setOpenSection] = reactExports.useState(null);
  const visible = useScrollDirection();
  const popupRef = reactExports.useRef(null);
  const menuBtnRef = reactExports.useRef(null);
  const { data: settings } = useSiteSettings();
  const waNumber = (settings == null ? void 0 : settings.whatsapp) ?? "6285212340778";
  const phone = (settings == null ? void 0 : settings.phone) ?? "085212340778";
  reactExports.useEffect(() => {
    if (!menuOpen) return;
    function onClickOutside(e) {
      if (popupRef.current && !popupRef.current.contains(e.target) && menuBtnRef.current && !menuBtnRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [menuOpen]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        ref: popupRef,
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 12 },
        transition: { duration: 0.2 },
        className: "fixed bottom-12 right-0 left-0 md:left-auto md:right-0 md:w-64 bg-[#3a3d40] z-40 shadow-xl border-t border-[#555] max-h-[60vh] overflow-y-auto",
        "data-ocid": "bottombar.menu_popup",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-0 py-1", children: MENU_ITEMS.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 8 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: idx * 0.04 },
            children: "children" in item && item.children ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setOpenSection(
                    openSection === item.label ? null : item.label
                  ),
                  className: "flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-white hover:bg-[#4a4d50] border-b border-[#555] transition-colors",
                  "data-ocid": `bottombar.menu.${item.label.toLowerCase().replace(/ /g, "_")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2.5", children: [
                      item.icon && /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-4 h-4 opacity-80" }),
                      item.label
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChevronRight,
                      {
                        className: `w-4 h-4 transition-transform ${openSection === item.label ? "rotate-90" : ""}`
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: openSection === item.label && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { height: 0 },
                  animate: { height: "auto" },
                  exit: { height: 0 },
                  className: "overflow-hidden bg-[#2e3033]",
                  children: item.children.map((child) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: child.to,
                      onClick: () => setMenuOpen(false),
                      className: "flex items-center gap-2 px-6 py-2.5 text-sm text-[#ddd] hover:text-white hover:bg-[#3a3d40] border-b border-[#444] transition-colors",
                      "data-ocid": `bottombar.menu.${child.label.toLowerCase().replace(/ /g, "_")}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 h-1 bg-[#CC0000] flex-shrink-0" }),
                        child.label
                      ]
                    },
                    child.to
                  ))
                }
              ) })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: item.to,
                onClick: () => setMenuOpen(false),
                className: "flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-white hover:bg-[#4a4d50] border-b border-[#555] transition-colors",
                "data-ocid": `bottombar.menu.${item.label.toLowerCase().replace(/ /g, "_")}`,
                children: [
                  item.icon && (() => {
                    const Icon = item.icon;
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 opacity-80" });
                  })(),
                  item.label
                ]
              }
            )
          },
          item.label
        )) })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "fixed bottom-0 left-0 right-0 h-12 z-50 flex",
        animate: { y: visible ? 0 : 56 },
        transition: { duration: 0.25, ease: "easeInOut" },
        "data-ocid": "bottombar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `tel:${phone}`,
              className: "flex-1 bg-[#CC0000] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all",
              "data-ocid": "bottombar.call_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium", children: "Telpon" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `https://wa.me/${waNumber}?text=Halo%2C%20saya%20ingin%20info%20kendaraan%20Mitsubishi`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 bg-[#398E3D] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all",
              "data-ocid": "bottombar.whatsapp_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium", children: "WhatsApp" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/simulasi-kredit",
              className: "flex-1 bg-[#FEA500] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all",
              "data-ocid": "bottombar.simulasi_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium", children: "Simulasi" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              ref: menuBtnRef,
              type: "button",
              onClick: () => setMenuOpen(!menuOpen),
              className: "flex-1 bg-[#0166C0] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all",
              "data-ocid": "bottombar.menu_button",
              children: [
                menuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium", children: "Menu" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
const PLATFORM_ICONS = {
  [SocialPlatform.facebook]: SiFacebook,
  [SocialPlatform.instagram]: SiInstagram,
  [SocialPlatform.youtube]: SiYoutube,
  [SocialPlatform.tiktok]: SiTiktok,
  [SocialPlatform.twitter]: SiX
};
function Footer() {
  const { data: settings } = useSiteSettings();
  const { data: socials } = useSocialLinks();
  const { data: stats } = useVisitorStats();
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[#262729] text-white", "data-ocid": "footer", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-[#CC0000] flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-sm", children: "M" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-base font-display", children: (settings == null ? void 0 : settings.siteName) ?? "Mitsubishi Srikandi Subang" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#aaa] text-sm leading-relaxed", children: (settings == null ? void 0 : settings.footerAbout) ?? "Dealer resmi Mitsubishi Srikandi Subang. Melayani penjualan kendaraan Mitsubishi MMKSI dan Mitsubishi Fuso dengan pelayanan terbaik." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-white font-semibold text-sm uppercase tracking-wider mb-4", children: "Hubungi Kami" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-[#aaa]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 flex-shrink-0 mt-0.5 text-[#CC0000]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `mailto:${(settings == null ? void 0 : settings.email) ?? "fuadmitsubishi2025@gmail.com"}`,
                className: "hover:text-white transition-colors break-all",
                children: (settings == null ? void 0 : settings.email) ?? "fuadmitsubishi2025@gmail.com"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-[#aaa]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 flex-shrink-0 mt-0.5 text-[#CC0000]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-relaxed", children: (settings == null ? void 0 : settings.address) ?? "Jl. Otto Iskandardinata No. 314, Sukamelang, Subang, Jawa Barat 41211" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-[#aaa]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 flex-shrink-0 mt-0.5 text-[#CC0000]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: (settings == null ? void 0 : settings.workingHours) ?? "Senin - Sabtu, 08.00 - 16.00" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-white font-semibold text-sm uppercase tracking-wider mb-4", children: "Ikuti Kami" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 mb-6", children: [
          socials == null ? void 0 : socials.map((s) => {
            const Icon = PLATFORM_ICONS[s.platform];
            if (!Icon || !s.url) return null;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: s.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors",
                "aria-label": s.platform,
                "data-ocid": `footer.social.${s.platform}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
              },
              s.platform
            );
          }),
          (!socials || socials.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://facebook.com",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors",
                "aria-label": "Facebook",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiFacebook, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://instagram.com",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors",
                "aria-label": "Instagram",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiInstagram, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://youtube.com",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors",
                "aria-label": "YouTube",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiYoutube, { className: "w-4 h-4" })
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-white font-semibold text-sm uppercase tracking-wider mb-4", children: "Statistik Pengunjung" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#aaa]", children: "Total Pengunjung" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold", children: stats ? formatCompact(stats.total) : "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#aaa]", children: "Hari Ini" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold", children: stats ? formatCompact(stats.today) : "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#aaa]", children: "Minggu Ini" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold", children: stats ? formatCompact(stats.thisWeek) : "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#aaa]", children: "Bulan Ini" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold", children: stats ? formatCompact(stats.thisMonth) : "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#aaa]", children: "Online Sekarang" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#CC0000] font-bold", children: stats ? formatCompact(stats.online) : "—" })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-[#333] py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#666]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "© ",
        year,
        " ",
        (settings == null ? void 0 : settings.siteName) ?? "Mitsubishi Srikandi Subang",
        ". All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "/admin/login",
            className: "text-[#555] hover:text-[#aaa] transition-colors",
            children: "Admin"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: caffeineUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hover:text-[#aaa] transition-colors",
            children: "Built with love using caffeine.ai"
          }
        )
      ] })
    ] }) })
  ] });
}
const NAV_LINKS = [
  { to: "/", label: "Home" },
  {
    label: "Produk Mitsubishi",
    to: "/mmksi",
    children: [{ to: "/mmksi", label: "Semua Model" }]
  },
  {
    label: "Produk Fuso",
    to: "/fuso",
    children: [
      { to: "/fuso/light-duty", label: "Light Duty" },
      { to: "/fuso/medium-duty", label: "Medium Duty" },
      { to: "/fuso/tractor-head", label: "Tractor Head" }
    ]
  },
  { to: "/promo", label: "Promo" },
  { to: "/testimoni", label: "Testimoni" },
  { to: "/blog", label: "Blog" },
  { to: "/kontak", label: "Kontak" }
];
function Navbar() {
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const [openDropdown, setOpenDropdown] = reactExports.useState(null);
  const [searchOpen, setSearchOpen] = reactExports.useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  const { data: settings } = useSiteSettings();
  const dropdownRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);
  reactExports.useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);
  const isActive = (to) => to === "/" ? pathname === "/" : pathname.startsWith(to);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: "bg-[#1a1c1e] sticky top-0 z-50 shadow-md",
      "data-ocid": "navbar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-14 md:h-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "flex items-center gap-2.5 flex-shrink-0",
                "data-ocid": "navbar.logo_link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-[#CC0000] flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-sm font-display", children: "M" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold text-sm md:text-base font-display block leading-none", children: (settings == null ? void 0 : settings.siteName) ?? "Mitsubishi Srikandi Subang" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#aaa] text-[10px] hidden sm:block", children: "Sales Consultant: Fuad" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "nav",
              {
                className: "hidden lg:flex items-center gap-0.5",
                ref: dropdownRef,
                children: NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: link.children ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setOpenDropdown(
                        openDropdown === link.label ? null : link.label
                      ),
                      className: `flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${isActive(link.to) ? "text-white" : "text-[#ccc] hover:text-white"}`,
                      "data-ocid": `navbar.${link.label.toLowerCase().replace(/ /g, "_")}`,
                      children: [
                        link.label,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ChevronDown,
                          {
                            className: `w-3.5 h-3.5 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`
                          }
                        ),
                        isActive(link.to) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-3 right-3 h-0.5 bg-[#CC0000]" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: openDropdown === link.label && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: -4 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -4 },
                      transition: { duration: 0.15 },
                      className: "absolute top-full left-0 mt-1 bg-[#1a1c1e] border border-[#333] shadow-lg min-w-[180px] z-50",
                      children: link.children.map((child, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: child.to,
                          className: `block px-4 py-2.5 text-sm transition-colors ${isActive(child.to) ? "text-white bg-[#CC0000]/10" : "text-[#ccc] hover:bg-[#262729] hover:text-white"}`,
                          style: { transitionDelay: `${i * 30}ms` },
                          "data-ocid": `navbar.dropdown.${child.label.toLowerCase().replace(/ /g, "_")}`,
                          children: child.label
                        },
                        child.to
                      ))
                    }
                  ) })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: link.to,
                    className: `relative px-3 py-2 text-sm font-medium transition-colors block ${isActive(link.to) ? "text-white" : "text-[#ccc] hover:text-white"}`,
                    "data-ocid": `navbar.${link.label.toLowerCase()}`,
                    children: [
                      link.label,
                      isActive(link.to) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-3 right-3 h-0.5 bg-[#CC0000]" })
                    ]
                  }
                ) }, link.label))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://wa.me/6285212340778",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-4 py-2 transition-colors",
                "data-ocid": "navbar.whatsapp_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 16 }),
                  "WhatsApp"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setSearchOpen(!searchOpen),
                  className: "lg:hidden text-[#ccc] hover:text-white p-2",
                  "aria-label": "Cari",
                  "data-ocid": "navbar.search_toggle",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setMobileOpen(!mobileOpen),
                  className: "lg:hidden text-[#ccc] hover:text-white p-2",
                  "aria-label": mobileOpen ? "Tutup menu" : "Buka menu",
                  "data-ocid": "navbar.hamburger",
                  children: mobileOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: searchOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              className: "overflow-hidden pb-3 lg:hidden",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: (e) => {
                    e.preventDefault();
                    const q = e.currentTarget.elements.namedItem("q").value;
                    if (q.trim())
                      window.location.href = `/search?q=${encodeURIComponent(q)}`;
                  },
                  className: "flex",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        name: "q",
                        type: "search",
                        placeholder: "Cari kendaraan, artikel...",
                        className: "flex-1 bg-[#262729] text-white text-sm px-3 py-2 border border-[#444] focus:outline-none focus:border-[#CC0000]",
                        "data-ocid": "navbar.search_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "submit",
                        className: "bg-[#CC0000] text-white px-4 py-2",
                        "data-ocid": "navbar.search_submit",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" })
                      }
                    )
                  ]
                }
              )
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            transition: { duration: 0.25 },
            className: "lg:hidden overflow-hidden border-t border-[#2a2d30]",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "bg-[#1a1c1e] px-4 py-2", children: NAV_LINKS.map((link, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: -12 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: idx * 0.05 },
                children: link.children ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setOpenDropdown(
                        openDropdown === link.label ? null : link.label
                      ),
                      className: "flex items-center justify-between w-full py-3 text-[#ccc] hover:text-white text-sm font-medium border-b border-[#2a2d30]",
                      "data-ocid": `navbar.mobile.${link.label.toLowerCase().replace(/ /g, "_")}`,
                      children: [
                        link.label,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ChevronDown,
                          {
                            className: `w-4 h-4 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: openDropdown === link.label && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { height: 0, opacity: 0 },
                      animate: { height: "auto", opacity: 1 },
                      exit: { height: 0, opacity: 0 },
                      className: "overflow-hidden pl-4",
                      children: link.children.map((child) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: child.to,
                          className: "flex items-center gap-2 py-2.5 text-[#bbb] hover:text-white text-sm border-b border-[#252729]",
                          "data-ocid": `navbar.mobile.${child.label.toLowerCase().replace(/ /g, "_")}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 h-1 bg-[#CC0000] flex-shrink-0" }),
                            child.label
                          ]
                        },
                        child.to
                      ))
                    }
                  ) })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: link.to,
                    className: `block py-3 text-sm font-medium border-b border-[#2a2d30] ${isActive(link.to) ? "text-[#CC0000]" : "text-[#ccc] hover:text-white"}`,
                    "data-ocid": `navbar.mobile.${link.label.toLowerCase()}`,
                    children: link.label
                  }
                )
              },
              link.label
            )) })
          }
        ) })
      ]
    }
  );
}
function PublicLayout() {
  const location = useLocation();
  const trackPageView = useTrackPageView();
  reactExports.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  reactExports.useEffect(() => {
    trackPageView.mutate(location.pathname);
  }, [location.pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BottomBar, {})
  ] });
}
export {
  PublicLayout
};
