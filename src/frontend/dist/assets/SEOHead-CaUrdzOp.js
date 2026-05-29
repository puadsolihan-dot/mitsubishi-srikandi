import { r as reactExports } from "./index-CCHKn2xg.js";
function SEOHead({
  title,
  description,
  keywords,
  ogImage,
  canonicalUrl
}) {
  reactExports.useEffect(() => {
    if (title) document.title = title;
    const setMeta = (attr, attrVal, content) => {
      let el = document.querySelector(
        `meta[${attr}="${attrVal}"]`
      );
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
    }
    if (keywords) setMeta("name", "keywords", keywords);
    if (title) {
      setMeta("property", "og:title", title);
      setMeta("name", "twitter:title", title);
    }
    if (ogImage) {
      setMeta("property", "og:image", ogImage);
      setMeta("name", "twitter:image", ogImage);
    }
    setMeta("name", "twitter:card", "summary_large_image");
    if (canonicalUrl) {
      let link = document.querySelector(
        "link[rel='canonical']"
      );
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    }
  }, [title, description, keywords, ogImage, canonicalUrl]);
  return null;
}
export {
  SEOHead as S
};
