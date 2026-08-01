"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "./brand-logo";
import { brand, navItems } from "../config/brand";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(scrollTop > 28);
      setProgress(Math.min(100, (scrollTop / maxScroll) * 100));
    };

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-28% 0px -58%", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => sectionObserver.observe(section));
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      sectionObserver.disconnect();
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="scroll-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>

        <a className="brand" href="#top" aria-label={`${brand.name} 返回首页`} onClick={closeMenu}>
          <BrandLogo />
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={activeHref === item.href ? "is-active" : ""}
            >
              <small>{String(index + 1).padStart(2, "0")}</small>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="search-button" aria-label="搜索网站内容"><span /></button>
          <a className="header-contact" href="#contact">联系合作 <i>↗</i></a>
          <button
            type="button"
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-grid" />
        <div className="mobile-menu-inner">
          <p>EXPLORE NEXORA</p>
          <nav aria-label="移动端导航">
            {navItems.map((item, index) => (
              <a key={item.label} href={item.href} onClick={closeMenu}>
                <small>{String(index + 1).padStart(2, "0")}</small>
                <strong>{item.label}</strong>
                <span>↗</span>
              </a>
            ))}
          </nav>
          <div className="mobile-menu-meta">
            <span>{brand.phone}</span>
            <span>{brand.email}</span>
          </div>
        </div>
      </div>
    </>
  );
}
