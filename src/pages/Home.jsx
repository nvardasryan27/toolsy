
import SEO from "../components/SEO";
import { useNavigate } from "react-router-dom";
import {
  Image,
  Maximize,
  RefreshCw,
  QrCode,
  ArrowRight,
} from "lucide-react";

const tools = [
  { id: "compressor", path: "/image-compressor", icon: Image },
  { id: "resizer", path: "/image-resizer", icon: Maximize },
  { id: "converter", path: "/image-converter", icon: RefreshCw },
  { id: "qr", path: "/qr-code-generator", icon: QrCode },
];

export default function Home({ t }) {
  const navigate = useNavigate();

  return (
    <>
        <SEO
            title="Toolsy – Free Online Image & QR Tools"
            description="Compress, resize and convert images online for free. Generate QR codes instantly with Toolsy. Fast, simple and secure online tools."
            keywords="free online tools, image compressor, image resizer, image converter, QR code generator"
        />
    <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            ✨ {t.hero.badge}
          </div>

          <h1>
            {t.hero.title}
            <br />
            <span>{t.hero.accent}</span>
          </h1>

          <p>{t.hero.description}</p>

          <button
            className="primary-button hero-button"
            onClick={() =>
              document.getElementById("tools")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {t.hero.button}
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="hero-visual">
          <div className="visual-card visual-card-main">
            <div className="visual-icon">
              <Image size={30} />
            </div>
            <strong>Toolsy Tools</strong>
            <p>Simple. Fast. Free.</p>
            <div className="visual-progress">
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="tools-section" id="tools">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              TOOLSY COLLECTION
            </span>
            <h2>{t.categories}</h2>
            <p>{t.popular}</p>
          </div>
        </div>

        <div className="tools-grid">
          {tools.map((tool) => {
            const Icon = tool.icon;
            const item = t.tools[tool.id];

            return (
              <button
                key={tool.id}
                className="tool-card"
                onClick={() => navigate(tool.path)}
              >
                <div className="tool-icon">
                  <Icon size={23} />
                </div>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <span className="tool-link">
                  {t.hero.button}
                  <ArrowRight size={16} />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
