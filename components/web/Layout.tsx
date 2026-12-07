"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Link, NavLink } from "./router";
import { usePathname } from "@/i18n/navigation";
import { features } from "@/lib/data/features";
import { Button, ButtonLink, cx, IconBox } from "./Ui";
import { openCookieSettings } from "./Consent";

export function SiteHeader({ hasBlog = false }: { hasBlog?: boolean }) {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFeaturesOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node))
        setFeaturesOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFeaturesOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand-link" aria-label="Movena, gå til forsiden">
          <img src="/brand/movena-horizontal-primary.png" alt="Movena" />
        </Link>
        <nav className="desktop-nav" aria-label="Primær navigation">
          <div className="features-trigger-wrap" ref={menuRef}>
            <Button
              variant="ghost"
              size="small"
              className={cx("nav-trigger", featuresOpen && "is-open")}
              aria-expanded={featuresOpen}
              onClick={() => setFeaturesOpen((open) => !open)}
            >
              Funktioner <ChevronDown size={15} />
            </Button>
            {featuresOpen && <FeaturesMenu />}
          </div>
          {hasBlog && (
            <NavLink to="/blog" className="nav-link">
              Blog
            </NavLink>
          )}
          <NavLink to="/om-os" className="nav-link">
            Om os
          </NavLink>
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href="tel:+4550282856">
            <Phone strokeWidth={2} aria-hidden="true" />
            +45 50 28 28 56
          </a>
          <a className="login-link" href="https://app.movena.io">
            Log ind
          </a>
          <ButtonLink to="/bliv-ringet-op" size="small">
            Bliv ringet op
          </ButtonLink>
          <Button
            variant="ghost"
            size="small"
            className="menu-button"
            aria-label={menuOpen ? "Luk menu" : "Åbn menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {menuOpen && <MobileMenu hasBlog={hasBlog} />}
    </header>
  );
}

function FeaturesMenu() {
  return (
    <div className="features-menu">
      <div className="features-menu-inner">
      <div className="features-menu-head">
        <span>Én platform til hele flytteforretningen</span>
      </div>
      <div className="features-menu-grid">
        {features.map((feature) => (
          <Link to={`/funktioner/${feature.slug}`} key={feature.slug}>
            <IconBox icon={feature.icon} />
            <span>
              <span className="menu-title">{feature.shortTitle}</span>
              <small>{feature.description}</small>
            </span>
          </Link>
        ))}
      </div>
      </div>
    </div>
  );
}

function MobileMenu({ hasBlog }: { hasBlog: boolean }) {
  return (
    <nav className="mobile-nav" aria-label="Mobil navigation">
      <div className="mobile-nav-label">Funktioner</div>
      {features.map((feature) => (
        <Link to={`/funktioner/${feature.slug}`} key={feature.slug}>
          <feature.icon size={18} strokeWidth={1.6} />
          {feature.shortTitle}
        </Link>
      ))}
      <div className="mobile-nav-divider" />
      {hasBlog && <Link to="/blog">Blog</Link>}
      <Link to="/om-os">Om os</Link>
      <Link to="/bliv-ringet-op">Bliv ringet op</Link>
      <a href="https://app.movena.io">Log ind</a>
    </nav>
  );
}

export function SiteFooter({ hasBlog = false }: { hasBlog?: boolean }) {
  return (
    <footer className="site-footer mf">
      <div className="mf-inner">
        <div className="mf-brand">
          <img src="/brand/movena-horizontal-inverse.png" alt="Movena" />
          <p>Alt, jeres flytteforretning behøver. Samlet i én platform.</p>
          <ButtonLink to="/bliv-ringet-op" variant="light" size="small">
            Bliv ringet op
          </ButtonLink>
        </div>
        <nav className="mf-col mf-features" aria-label="Funktioner">
          <span className="mf-title">Funktioner</span>
          <ul>
            {features.map((feature) => (
              <li key={feature.slug}>
                <Link to={`/funktioner/${feature.slug}`}>{feature.shortTitle}</Link>
              </li>
            ))}
            <li>
              <Link to="/integrationer">Integrationer</Link>
            </li>
          </ul>
        </nav>
        <nav className="mf-col" aria-label="Virksomhed">
          <span className="mf-title">Virksomhed</span>
          <ul>
            <li>
              <Link to="/om-os">Om os</Link>
            </li>
            {hasBlog && (
              <li>
                <Link to="/blog">Blog</Link>
              </li>
            )}
            <li>
              <Link to="/bliv-ringet-op">Bliv ringet op</Link>
            </li>
            <li>
              <a href="https://app.movena.io">Log ind</a>
            </li>
          </ul>
        </nav>
        <div className="mf-col">
          <span className="mf-title">Kontakt</span>
          <ul className="mf-contact">
            <li>
              <a href="tel:+4550282856">
                <Phone strokeWidth={1.5} aria-hidden="true" /> +45 50 28 28 56
              </a>
            </li>
            <li>
              <a href="mailto:info@movena.io">
                <Mail strokeWidth={1.5} aria-hidden="true" /> info@movena.io
              </a>
            </li>
            <li>
              <span>
                <MapPin strokeWidth={1.5} aria-hidden="true" /> Rådhuspladsen 16, 1550 København
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mf-bottom">
        <span>© 2026 Movena ApS · CVR 46764129</span>
        <span className="mf-legal">
          <Link to="/privatliv">Privatliv</Link>
          <Link to="/vilkaar">Vilkår</Link>
          <button type="button" className="mf-cookies" onClick={openCookieSettings}>
            Cookie-indstillinger
          </button>
        </span>
      </div>
    </footer>
  );
}
