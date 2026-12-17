
import { Link } from "react-router-dom";

export default function Footer({ t, language }) {
  return (
    <footer className="footer">
      <Link to="/" className="logo">
        toolsy<span>.</span>
      </Link>

      <p>{t.footer.description}</p>

      <nav className="footer-links">
        <Link to="/privacy-policy">
          {language === "hy" ? "Գաղտնիության քաղաքականություն" : "Privacy Policy"}
        </Link>

        <Link to="/terms">
          {language === "hy" ? "Օգտագործման պայմաններ" : "Terms of Service"}
        </Link>
      </nav>

      <small>
        © {new Date().getFullYear()} Toolsy. {t.footer.rights}
      </small>
    </footer>
  );
}
