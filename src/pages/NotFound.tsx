import { useEffect } from "react";
import { Link } from "react-router-dom";
import { setPageSeo } from "@/utils/seo";

export default function NotFound({ title = "Page not found", to = "/", label = "Return to portfolio" }) {
  useEffect(() => {
    setPageSeo(title + " | Kaushik Yellanki", "This page could not be found in the Kaushik Yellanki portfolio.", null);
  }, [title]);

  return <div className="wrap reading-page"><p className="eyebrow">404</p><h1 className="section-title mt-3 mb-5" tabIndex={-1} data-route-heading>{title}</h1>
    <Link className="text-link" to={to}>← {label}</Link>
  </div>;
}
