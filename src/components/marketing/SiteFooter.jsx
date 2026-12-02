import { Link } from "react-router-dom";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Concepts", href: "/#projects" },
  { label: "Our process", href: "/#process" },
  { label: "Contact", href: "/#contact" }
];

export default function SiteFooter() {
  return (
    <footer className="ab-footer">
      <div className="ab-footer__top">
        <div className="ab-footer__brand">
          <Link className="ab-wordmark ab-wordmark--footer" to="/">
            <span className="ab-wordmark__name">APEXBUILD</span>
            <span className="ab-wordmark__descriptor">CONSTRUCTION</span>
          </Link>
          <p>Built with purpose. Made to last.</p>
        </div>

        <div className="ab-footer__navigation">
          <span className="ab-eyebrow">Explore</span>
          {footerLinks.map((item) => (
            <Link key={item.href} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="ab-footer__note">
          <span className="ab-eyebrow">A considered approach</span>
          <p>
            Thoughtful planning, clear communication and careful attention
            to the spaces people use every day.
          </p>
          <p className="ab-footer__disclaimer">
            Demonstration website · No enquiry form connected
          </p>
        </div>
      </div>

      <div className="ab-footer__bottom">
        <span>© {new Date().getFullYear()} ApexBuild Construction</span>
        <span>Concept website · Business details to be confirmed</span>
      </div>
    </footer>
  );
}
