import { r as reactExports, j as jsxRuntimeExports, R as React } from "./index-CCHKn2xg.js";
import { u as useActor, f as LogoType, S as SocialPlatform, c as createActor } from "./backend-CjLMck42.js";
import { M as MediaPicker } from "./MediaPicker-CaTCs7nh.js";
import { R as RichTextEditor } from "./RichTextEditor-CHUX1Xp5.js";
import { d as useControllableState, P as Primitive, c as composeEventHandlers, b as createContextScope, u as useLayoutEffect2 } from "./index-BZtuJiVm.js";
import { j as useId, q as Presence, l as createCollection, i as useDirection } from "./index-l1pEk2Sc.js";
import { u as useComposedRefs, B as Button } from "./button-B1km2g8v.js";
import { c as cn } from "./utils-2v2HxlWs.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { T as Textarea } from "./textarea-DNxmBAsk.js";
import { a as SiTiktok, d as SiFacebook, b as SiYoutube, c as SiInstagram, S as SiX } from "./index-8qYZp9nX.js";
import { u as ue } from "./index-p-DJzLLc.js";
import "./tabs-D-BFWUu7.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./useBackend-iwgN5fY8.js";
import "./x-DbQKukdp.js";
import "./image-Kz2tds3X.js";
import "./check-Dn-kuPRO.js";
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext, createCollapsibleScope] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            "data-state": getState$1(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Collapsible.displayName = COLLAPSIBLE_NAME;
var TRIGGER_NAME$1 = "CollapsibleTrigger";
var CollapsibleTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME$1, __scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.contentId,
        "aria-expanded": context.open || false,
        "data-state": getState$1(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
CollapsibleTrigger.displayName = TRIGGER_NAME$1;
var CONTENT_NAME$1 = "CollapsibleContent";
var CollapsibleContent = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME$1, props.__scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }
);
CollapsibleContent.displayName = CONTENT_NAME$1;
var CollapsibleContentImpl = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME$1, __scopeCollapsible);
  const [isPresent, setIsPresent] = reactExports.useState(present);
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = reactExports.useRef(0);
  const height = heightRef.current;
  const widthRef = reactExports.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = reactExports.useRef(isOpen);
  const originalStylesRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-state": getState$1(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
});
function getState$1(open) {
  return open ? "open" : "closed";
}
var Root = Collapsible;
var Trigger = CollapsibleTrigger;
var Content = CollapsibleContent;
var ACCORDION_NAME = "Accordion";
var ACCORDION_KEYS = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];
var [Collection, useCollection, createCollectionScope] = createCollection(ACCORDION_NAME);
var [createAccordionContext] = createContextScope(ACCORDION_NAME, [
  createCollectionScope,
  createCollapsibleScope
]);
var useCollapsibleScope = createCollapsibleScope();
var Accordion$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { type, ...accordionProps } = props;
    const singleProps = accordionProps;
    const multipleProps = accordionProps;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Provider, { scope: props.__scopeAccordion, children: type === "multiple" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImplMultiple, { ...multipleProps, ref: forwardedRef }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImplSingle, { ...singleProps, ref: forwardedRef }) });
  }
);
Accordion$1.displayName = ACCORDION_NAME;
var [AccordionValueProvider, useAccordionValueContext] = createAccordionContext(ACCORDION_NAME);
var [AccordionCollapsibleProvider, useAccordionCollapsibleContext] = createAccordionContext(
  ACCORDION_NAME,
  { collapsible: false }
);
var AccordionImplSingle = React.forwardRef(
  (props, forwardedRef) => {
    const {
      value: valueProp,
      defaultValue,
      onValueChange = () => {
      },
      collapsible = false,
      ...accordionSingleProps
    } = props;
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? "",
      onChange: onValueChange,
      caller: ACCORDION_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionValueProvider,
      {
        scope: props.__scopeAccordion,
        value: React.useMemo(() => value ? [value] : [], [value]),
        onItemOpen: setValue,
        onItemClose: React.useCallback(() => collapsible && setValue(""), [collapsible, setValue]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImpl, { ...accordionSingleProps, ref: forwardedRef }) })
      }
    );
  }
);
var AccordionImplMultiple = React.forwardRef((props, forwardedRef) => {
  const {
    value: valueProp,
    defaultValue,
    onValueChange = () => {
    },
    ...accordionMultipleProps
  } = props;
  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue ?? [],
    onChange: onValueChange,
    caller: ACCORDION_NAME
  });
  const handleItemOpen = React.useCallback(
    (itemValue) => setValue((prevValue = []) => [...prevValue, itemValue]),
    [setValue]
  );
  const handleItemClose = React.useCallback(
    (itemValue) => setValue((prevValue = []) => prevValue.filter((value2) => value2 !== itemValue)),
    [setValue]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AccordionValueProvider,
    {
      scope: props.__scopeAccordion,
      value,
      onItemOpen: handleItemOpen,
      onItemClose: handleItemClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImpl, { ...accordionMultipleProps, ref: forwardedRef }) })
    }
  );
});
var [AccordionImplProvider, useAccordionContext] = createAccordionContext(ACCORDION_NAME);
var AccordionImpl = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, disabled, dir, orientation = "vertical", ...accordionProps } = props;
    const accordionRef = React.useRef(null);
    const composedRefs = useComposedRefs(accordionRef, forwardedRef);
    const getItems = useCollection(__scopeAccordion);
    const direction = useDirection(dir);
    const isDirectionLTR = direction === "ltr";
    const handleKeyDown = composeEventHandlers(props.onKeyDown, (event) => {
      var _a;
      if (!ACCORDION_KEYS.includes(event.key)) return;
      const target = event.target;
      const triggerCollection = getItems().filter((item) => {
        var _a2;
        return !((_a2 = item.ref.current) == null ? void 0 : _a2.disabled);
      });
      const triggerIndex = triggerCollection.findIndex((item) => item.ref.current === target);
      const triggerCount = triggerCollection.length;
      if (triggerIndex === -1) return;
      event.preventDefault();
      let nextIndex = triggerIndex;
      const homeIndex = 0;
      const endIndex = triggerCount - 1;
      const moveNext = () => {
        nextIndex = triggerIndex + 1;
        if (nextIndex > endIndex) {
          nextIndex = homeIndex;
        }
      };
      const movePrev = () => {
        nextIndex = triggerIndex - 1;
        if (nextIndex < homeIndex) {
          nextIndex = endIndex;
        }
      };
      switch (event.key) {
        case "Home":
          nextIndex = homeIndex;
          break;
        case "End":
          nextIndex = endIndex;
          break;
        case "ArrowRight":
          if (orientation === "horizontal") {
            if (isDirectionLTR) {
              moveNext();
            } else {
              movePrev();
            }
          }
          break;
        case "ArrowDown":
          if (orientation === "vertical") {
            moveNext();
          }
          break;
        case "ArrowLeft":
          if (orientation === "horizontal") {
            if (isDirectionLTR) {
              movePrev();
            } else {
              moveNext();
            }
          }
          break;
        case "ArrowUp":
          if (orientation === "vertical") {
            movePrev();
          }
          break;
      }
      const clampedIndex = nextIndex % triggerCount;
      (_a = triggerCollection[clampedIndex].ref.current) == null ? void 0 : _a.focus();
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionImplProvider,
      {
        scope: __scopeAccordion,
        disabled,
        direction: dir,
        orientation,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Slot, { scope: __scopeAccordion, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            ...accordionProps,
            "data-orientation": orientation,
            ref: composedRefs,
            onKeyDown: disabled ? void 0 : handleKeyDown
          }
        ) })
      }
    );
  }
);
var ITEM_NAME = "AccordionItem";
var [AccordionItemProvider, useAccordionItemContext] = createAccordionContext(ITEM_NAME);
var AccordionItem$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, value, ...accordionItemProps } = props;
    const accordionContext = useAccordionContext(ITEM_NAME, __scopeAccordion);
    const valueContext = useAccordionValueContext(ITEM_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    const triggerId = useId();
    const open = value && valueContext.value.includes(value) || false;
    const disabled = accordionContext.disabled || props.disabled;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionItemProvider,
      {
        scope: __scopeAccordion,
        open,
        disabled,
        triggerId,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            "data-orientation": accordionContext.orientation,
            "data-state": getState(open),
            ...collapsibleScope,
            ...accordionItemProps,
            ref: forwardedRef,
            disabled,
            open,
            onOpenChange: (open2) => {
              if (open2) {
                valueContext.onItemOpen(value);
              } else {
                valueContext.onItemClose(value);
              }
            }
          }
        )
      }
    );
  }
);
AccordionItem$1.displayName = ITEM_NAME;
var HEADER_NAME = "AccordionHeader";
var AccordionHeader = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...headerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(HEADER_NAME, __scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.h3,
      {
        "data-orientation": accordionContext.orientation,
        "data-state": getState(itemContext.open),
        "data-disabled": itemContext.disabled ? "" : void 0,
        ...headerProps,
        ref: forwardedRef
      }
    );
  }
);
AccordionHeader.displayName = HEADER_NAME;
var TRIGGER_NAME = "AccordionTrigger";
var AccordionTrigger$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...triggerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(TRIGGER_NAME, __scopeAccordion);
    const collapsibleContext = useAccordionCollapsibleContext(TRIGGER_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.ItemSlot, { scope: __scopeAccordion, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Trigger,
      {
        "aria-disabled": itemContext.open && !collapsibleContext.collapsible || void 0,
        "data-orientation": accordionContext.orientation,
        id: itemContext.triggerId,
        ...collapsibleScope,
        ...triggerProps,
        ref: forwardedRef
      }
    ) });
  }
);
AccordionTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "AccordionContent";
var AccordionContent$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...contentProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(CONTENT_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content,
      {
        role: "region",
        "aria-labelledby": itemContext.triggerId,
        "data-orientation": accordionContext.orientation,
        ...collapsibleScope,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ["--radix-accordion-content-height"]: "var(--radix-collapsible-content-height)",
          ["--radix-accordion-content-width"]: "var(--radix-collapsible-content-width)",
          ...props.style
        }
      }
    );
  }
);
AccordionContent$1.displayName = CONTENT_NAME;
function getState(open) {
  return open ? "open" : "closed";
}
var Root2 = Accordion$1;
var Item = AccordionItem$1;
var Header = AccordionHeader;
var Trigger2 = AccordionTrigger$1;
var Content2 = AccordionContent$1;
function Accordion({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "accordion", ...props });
}
function AccordionItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item,
    {
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { className: "flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Trigger2,
    {
      "data-slot": "accordion-trigger",
      className: cn(
        "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content2,
    {
      "data-slot": "accordion-content",
      className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}
function strToBigint(s) {
  if (!s) return void 0;
  try {
    return BigInt(s);
  } catch {
    return void 0;
  }
}
function SectionSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
  ] });
}
function SaveButton({
  onClick,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      type: "button",
      onClick,
      disabled: loading,
      className: "mt-4",
      "data-ocid": "pengaturan.save_button",
      children: loading ? "Menyimpan..." : "Simpan"
    }
  );
}
function PengaturanAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const [initialLoading, setInitialLoading] = reactExports.useState(true);
  const [savingSection, setSavingSection] = reactExports.useState(null);
  const [logos, setLogos] = reactExports.useState({});
  const [heroSettings, setHeroSettings] = reactExports.useState({
    heroVideoId: void 0,
    mmksiCatalogHeroId: void 0,
    fusoHeroId: void 0,
    fusoLightDutyHeroId: void 0,
    fusoMediumDutyHeroId: void 0,
    fusoTractorHeadHeroId: void 0
  });
  const [sliders, setSliders] = reactExports.useState([]);
  const [runningText, setRunningText] = reactExports.useState("");
  const [siteSettings, setSiteSettings] = reactExports.useState({
    siteName: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    workingHours: "",
    aboutTitle: "",
    aboutDescription: "",
    footerAbout: "",
    runningText: ""
  });
  const [aboutTitle, setAboutTitle] = reactExports.useState("");
  const [aboutDescription, setAboutDescription] = reactExports.useState("");
  const [footerAbout, setFooterAbout] = reactExports.useState("");
  const [salesName, setSalesName] = reactExports.useState("");
  const [salesPhotoId, setSalesPhotoId] = reactExports.useState(
    void 0
  );
  const [socials, setSocials] = reactExports.useState({
    tiktok: "",
    facebook: "",
    youtube: "",
    instagram: "",
    twitter: ""
  });
  const [seoMeta, setSeoMeta] = reactExports.useState({
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    canonicalUrl: ""
  });
  const [seoOgImageId, setSeoOgImageId] = reactExports.useState(
    void 0
  );
  reactExports.useEffect(() => {
    if (!actorReady) return;
    async function loadAll() {
      if (!actor) return;
      try {
        const [settings, sales, socialLinks, hero, sldrs, logosArr, seo] = await Promise.all([
          actor.getSiteSettings(),
          actor.getSalesProfile(),
          actor.listSocialLinks(),
          actor.getHeroSettings(),
          actor.listHomepageSliders(),
          actor.listLogos(),
          actor.getSeoMeta("global", BigInt(0))
        ]);
        setSiteSettings(settings);
        setRunningText(settings.runningText);
        setAboutTitle(settings.aboutTitle);
        setAboutDescription(settings.aboutDescription);
        setFooterAbout(settings.footerAbout);
        setSalesName(sales.name);
        if (sales.photoId)
          setSalesPhotoId(strToBigint(sales.photoId));
        const socialMap = {
          tiktok: "",
          facebook: "",
          youtube: "",
          instagram: "",
          twitter: ""
        };
        for (const s of socialLinks)
          socialMap[s.platform] = s.url;
        setSocials(socialMap);
        setHeroSettings(hero);
        const sorted = [...sldrs].sort(
          (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
        );
        setSliders(
          [1, 2, 3].map((i) => {
            const ex = sorted[i - 1];
            return ex ? {
              id: ex.id,
              title: ex.title,
              subtitle: ex.subtitle,
              mediaId: ex.mediaId ? strToBigint(ex.mediaId) : void 0,
              displayOrder: ex.displayOrder
            } : {
              id: BigInt(0),
              title: "",
              subtitle: "",
              mediaId: void 0,
              displayOrder: BigInt(i)
            };
          })
        );
        const logoMap = {};
        for (const l of logosArr) {
          logoMap[l.logoType] = l.mediaId ? strToBigint(l.mediaId) : void 0;
        }
        setLogos(logoMap);
        if (seo) {
          setSeoMeta(seo);
          setSeoOgImageId(
            seo.ogImageId ? strToBigint(seo.ogImageId) : void 0
          );
        }
      } catch (err) {
        console.error("Load settings error", err);
        ue.error("Gagal memuat data pengaturan");
      } finally {
        setInitialLoading(false);
      }
    }
    loadAll();
  }, [actorReady]);
  async function saveLogos() {
    if (!actor) return;
    setSavingSection("logos");
    try {
      const types = Object.values(LogoType);
      await Promise.all(
        types.map(
          (t) => actor.setLogo(
            t,
            logos[t] !== void 0 ? logos[t].toString() : null
          )
        )
      );
      ue.success("Logo berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan logo");
    } finally {
      setSavingSection(null);
    }
  }
  async function saveHero() {
    if (!actor) return;
    setSavingSection("hero");
    try {
      await actor.updateHeroSettings(heroSettings);
      await Promise.all(
        sliders.filter((s) => s.id !== BigInt(0)).map(
          (s) => actor.updateHomepageSlider(
            s.id,
            s.title,
            s.subtitle,
            s.mediaId !== void 0 ? s.mediaId.toString() : null,
            s.displayOrder
          )
        )
      );
      await Promise.all(
        sliders.filter((s) => s.id === BigInt(0) && s.title).map(
          (s) => actor.addHomepageSlider(
            s.title,
            s.subtitle,
            s.mediaId !== void 0 ? s.mediaId.toString() : null,
            s.displayOrder
          )
        )
      );
      const updated = { ...siteSettings, runningText };
      await actor.updateSiteSettings(updated);
      setSiteSettings(updated);
      const refreshedSliders = await actor.listHomepageSliders();
      const sortedRefreshed = [...refreshedSliders].sort(
        (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
      );
      setSliders(
        [1, 2, 3].map((i) => {
          const ex = sortedRefreshed[i - 1];
          return ex ? {
            id: ex.id,
            title: ex.title,
            subtitle: ex.subtitle,
            mediaId: ex.mediaId ? strToBigint(ex.mediaId) : void 0,
            displayOrder: ex.displayOrder
          } : {
            id: BigInt(0),
            title: "",
            subtitle: "",
            mediaId: void 0,
            displayOrder: BigInt(i)
          };
        })
      );
      ue.success("Pengaturan hero berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan pengaturan hero");
    } finally {
      setSavingSection(null);
    }
  }
  async function saveSiteInfo() {
    if (!actor) return;
    setSavingSection("siteInfo");
    try {
      const updated = {
        ...siteSettings,
        aboutTitle,
        aboutDescription,
        footerAbout
      };
      await actor.updateSiteSettings(updated);
      setSiteSettings(updated);
      ue.success("Informasi situs berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan informasi situs");
    } finally {
      setSavingSection(null);
    }
  }
  async function saveAbout() {
    if (!actor) return;
    setSavingSection("about");
    try {
      const updated = {
        ...siteSettings,
        aboutTitle,
        aboutDescription,
        footerAbout
      };
      await actor.updateSiteSettings(updated);
      setSiteSettings(updated);
      ue.success("Tentang Kami berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan Tentang Kami");
    } finally {
      setSavingSection(null);
    }
  }
  async function saveSales() {
    if (!actor) return;
    setSavingSection("sales");
    try {
      await actor.updateSalesProfile(
        salesName,
        salesPhotoId !== void 0 ? salesPhotoId.toString() : null
      );
      ue.success("Profil sales berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan profil sales");
    } finally {
      setSavingSection(null);
    }
  }
  async function saveSocials() {
    if (!actor) return;
    setSavingSection("socials");
    try {
      const platforms = Object.values(SocialPlatform);
      await Promise.all(
        platforms.map((p) => actor.setSocialLink(p, socials[p] ?? ""))
      );
      ue.success("Media sosial berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan media sosial");
    } finally {
      setSavingSection(null);
    }
  }
  async function saveSeo() {
    if (!actor) return;
    setSavingSection("seo");
    try {
      await actor.setSeoMeta(
        "global",
        BigInt(0),
        seoMeta.metaTitle ?? "",
        seoMeta.metaDescription ?? "",
        seoMeta.metaKeywords ?? "",
        seoOgImageId !== void 0 ? seoOgImageId.toString() : null,
        seoMeta.canonicalUrl ?? ""
      );
      ue.success("SEO global berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan SEO global");
    } finally {
      setSavingSection(null);
    }
  }
  function updateSlider(idx, field, value) {
    setSliders(
      (prev) => prev.map((s, i) => i === idx ? { ...s, [field]: value } : s)
    );
  }
  if (initialLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Pengaturan Website" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionSkeleton, {})
    ] });
  }
  const logoFields = [
    { key: "main", label: "Logo Utama" },
    { key: "favicon", label: "Favicon" },
    { key: "navbarMmksi", label: "Logo Navbar MMKSI" },
    { key: "navbarFuso", label: "Logo Navbar Fuso" },
    { key: "footer", label: "Logo Footer" },
    { key: "adminLogin", label: "Logo Halaman Login Admin" }
  ];
  const socialFields = [
    {
      key: "tiktok",
      label: "TikTok",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiTiktok, { className: "w-5 h-5" })
    },
    {
      key: "facebook",
      label: "Facebook",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiFacebook, { className: "w-5 h-5 text-blue-600" })
    },
    {
      key: "youtube",
      label: "YouTube",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiYoutube, { className: "w-5 h-5 text-red-600" })
    },
    {
      key: "instagram",
      label: "Instagram",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiInstagram, { className: "w-5 h-5 text-pink-500" })
    },
    {
      key: "twitter",
      label: "Twitter / X",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiX, { className: "w-5 h-5" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-2xl font-bold font-display",
          "data-ocid": "pengaturan.page",
          children: "Pengaturan Website"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Kelola seluruh konfigurasi global website dari sini." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Accordion, { type: "multiple", defaultValue: ["logos"], className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "logos",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.logos.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "🖼️ Logo & Branding" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6", children: logoFields.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    accept: "image",
                    label: `Pilih ${label}`,
                    value: logos[key],
                    onChange: (id) => setLogos((prev) => ({ ...prev, [key]: id }))
                  }
                )
              ] }, key)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SaveButton,
                {
                  onClick: saveLogos,
                  loading: savingSection === "logos"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "hero",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.hero.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "🎬 Hero Homepage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6 space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Hero Video Homepage" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    accept: "video",
                    label: "Pilih Video Hero",
                    value: heroSettings.heroVideoId ? strToBigint(heroSettings.heroVideoId) : void 0,
                    onChange: (id) => setHeroSettings((prev) => ({
                      ...prev,
                      heroVideoId: id !== void 0 ? id.toString() : void 0
                    }))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Running Text" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: runningText,
                    onChange: (e) => setRunningText(e.target.value),
                    placeholder: "Teks berjalan di navbar...",
                    "data-ocid": "pengaturan.running_text.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-muted-foreground", children: "Banner Slider (3 Banner)" }),
                sliders.map((slider, idx) => {
                  var _a;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "border border-border p-4 space-y-3 bg-muted/30",
                      "data-ocid": `pengaturan.slider.item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-sm", children: [
                          "Slider ",
                          idx + 1
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Banner Image" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            MediaPicker,
                            {
                              accept: "image",
                              label: "Pilih Banner",
                              value: slider.mediaId,
                              onChange: (id) => updateSlider(idx, "mediaId", id)
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Judul" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                value: slider.title,
                                onChange: (e) => updateSlider(idx, "title", e.target.value),
                                placeholder: "Judul banner",
                                "data-ocid": `pengaturan.slider_title.${idx + 1}.input`
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Sub Judul" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                value: slider.subtitle,
                                onChange: (e) => updateSlider(idx, "subtitle", e.target.value),
                                placeholder: "Sub judul banner",
                                "data-ocid": `pengaturan.slider_subtitle.${idx + 1}.input`
                              }
                            )
                          ] })
                        ] })
                      ]
                    },
                    ((_a = slider.id) == null ? void 0 : _a.toString()) || String(idx)
                  );
                })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SaveButton, { onClick: saveHero, loading: savingSection === "hero" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "siteInfo",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.siteinfo.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "ℹ️ Informasi Situs" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
                [
                  ["siteName", "Nama Situs", "text"],
                  ["workingHours", "Jam Operasional", "text"],
                  ["phone", "Nomor Telepon", "tel"],
                  ["whatsapp", "Nomor WhatsApp", "tel"],
                  ["email", "Email", "email"]
                ].map(([field, label, type]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type,
                      value: siteSettings[field],
                      onChange: (e) => setSiteSettings((prev) => ({
                        ...prev,
                        [field]: e.target.value
                      })),
                      "data-ocid": `pengaturan.${field}.input`
                    }
                  )
                ] }, field)),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 md:col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Alamat Dealer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      value: siteSettings.address,
                      onChange: (e) => setSiteSettings((prev) => ({
                        ...prev,
                        address: e.target.value
                      })),
                      rows: 3,
                      "data-ocid": "pengaturan.address.textarea"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SaveButton,
                {
                  onClick: saveSiteInfo,
                  loading: savingSection === "siteInfo"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "about",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.about.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "🏢 Tentang Kami" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Judul Tentang Kami" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: aboutTitle,
                    onChange: (e) => setAboutTitle(e.target.value),
                    placeholder: "Judul section about di homepage",
                    "data-ocid": "pengaturan.about_title.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Deskripsi Tentang Kami" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RichTextEditor,
                  {
                    value: aboutDescription,
                    onChange: setAboutDescription,
                    placeholder: "Deskripsi tentang dealer...",
                    minHeight: 200
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Deskripsi Footer (About Us Footer)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    value: footerAbout,
                    onChange: (e) => setFooterAbout(e.target.value),
                    rows: 3,
                    placeholder: "Teks singkat di footer...",
                    "data-ocid": "pengaturan.footer_about.textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SaveButton,
                {
                  onClick: saveAbout,
                  loading: savingSection === "about"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "sales",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.sales.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "👤 Profil Sales Consultant" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Foto Sales Consultant" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    accept: "image",
                    label: "Pilih Foto Sales",
                    value: salesPhotoId,
                    onChange: setSalesPhotoId
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Nama Sales Consultant" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: salesName,
                    onChange: (e) => setSalesName(e.target.value),
                    placeholder: "Nama lengkap sales",
                    "data-ocid": "pengaturan.sales_name.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SaveButton,
                {
                  onClick: saveSales,
                  loading: savingSection === "sales"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "socials",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.socials.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "📲 Media Sosial" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6 space-y-4", children: [
              socialFields.map(({ key, label, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "flex items-center gap-2", children: [
                  icon,
                  " ",
                  label
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: socials[key] ?? "",
                    onChange: (e) => setSocials((prev) => ({ ...prev, [key]: e.target.value })),
                    placeholder: `https://${key}.com/...`,
                    "data-ocid": `pengaturan.social_${key}.input`
                  }
                )
              ] }, key)),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SaveButton,
                {
                  onClick: saveSocials,
                  loading: savingSection === "socials"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AccordionItem,
        {
          value: "seo",
          className: "bg-card border rounded-none shadow-sm",
          "data-ocid": "pengaturan.seo.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-6 py-4 text-base font-semibold hover:no-underline", children: "🔍 SEO Global Website" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 pb-6 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: seoMeta.metaTitle ?? "",
                      onChange: (e) => setSeoMeta((prev) => ({
                        ...prev,
                        metaTitle: e.target.value
                      })),
                      placeholder: "Meta title global...",
                      "data-ocid": "pengaturan.seo_title.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Canonical URL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: seoMeta.canonicalUrl ?? "",
                      onChange: (e) => setSeoMeta((prev) => ({
                        ...prev,
                        canonicalUrl: e.target.value
                      })),
                      placeholder: "https://",
                      "data-ocid": "pengaturan.seo_canonical.input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    value: seoMeta.metaDescription ?? "",
                    onChange: (e) => setSeoMeta((prev) => ({
                      ...prev,
                      metaDescription: e.target.value
                    })),
                    rows: 3,
                    placeholder: "Deskripsi singkat website...",
                    "data-ocid": "pengaturan.seo_description.textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Keywords" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: seoMeta.metaKeywords ?? "",
                    onChange: (e) => setSeoMeta((prev) => ({
                      ...prev,
                      metaKeywords: e.target.value
                    })),
                    placeholder: "keyword1, keyword2, keyword3",
                    "data-ocid": "pengaturan.seo_keywords.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "OG Image" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    accept: "image",
                    label: "Pilih OG Image",
                    value: seoOgImageId,
                    onChange: setSeoOgImageId
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SaveButton, { onClick: saveSeo, loading: savingSection === "seo" })
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  PengaturanAdmin as default
};
