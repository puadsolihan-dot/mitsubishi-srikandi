import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export function SEOHead({
  title,
  description,
  keywords,
  ogImage,
  canonicalUrl,
}: SEOHeadProps) {
  useEffect(() => {
    // Title
    if (title) document.title = title;

    // Helper to upsert a meta tag
    const setMeta = (attr: string, attrVal: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(
        `meta[${attr}="${attrVal}"]`,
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

    // Canonical
    if (canonicalUrl) {
      let link = document.querySelector<HTMLLinkElement>(
        "link[rel='canonical']",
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
