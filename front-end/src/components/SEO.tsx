import { useEffect } from "react";

type SEOProps = {
  title: string;
  description?: string;
  canonicalPath?: string;
};

const SEO = ({ title, description, canonicalPath = "/" }: SEOProps) => {
  useEffect(() => {
    document.title = title;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    const existing = document.querySelector('link[rel="canonical"]');
    const href = canonicalPath.startsWith("http") ? canonicalPath : canonicalPath === "/" ? "/" : canonicalPath;
    if (existing) {
      existing.setAttribute("href", href);
    } else {
      const link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      link.setAttribute("href", href);
      document.head.appendChild(link);
    }
  }, [title, description, canonicalPath]);

  return null;
};

export default SEO;