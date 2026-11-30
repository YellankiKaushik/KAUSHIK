import { Link } from "react-router-dom";

export default function NotFound({ title = "Page not found", to = "/", label = "Return to portfolio" }) {
  return <div className="wrap reading-page"><p className="eyebrow">404</p><h1 className="section-title mt-3 mb-5">{title}</h1>
    <Link className="text-link" to={to}>← {label}</Link>
  </div>;
}
