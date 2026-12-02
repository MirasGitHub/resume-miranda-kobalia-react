import { useEffect, useState } from "react";
import content from "./data/content.js";

import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Skills from "./components/Skills.jsx";
import Tools from "./components/Tools.jsx";
import Certificates from "./components/Certificates.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";

// Language comes from the URL hash: "#ka" = Georgian, anything else = English.
function getLang() {
  return window.location.hash === "#ka" ? "ka" : "en";
}

export default function App() {
  const [lang, setLang] = useState(getLang);

  // React to the EN / ქა links (they only change the hash).
  useEffect(() => {
    const onHashChange = () => setLang(getLang());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Keep <html lang> and the tab title in sync (the CSS has Georgian-specific rules).
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content[lang].meta.title;
  }, [lang]);

  const t = content[lang];

  return (
    <main className="resume">
      <Hero lang={lang} hero={t.hero} contacts={t.contacts} />
      <Stats stats={t.stats} />

      <div className="layout">
        <aside className="sidebar">
          <Skills title={t.sections["01"]} skills={t.skills} />
          <Tools title={t.sections["02"]} tools={t.tools} />
          <Certificates title={t.sections["03"]} items={t.certificates} />
        </aside>

        <div className="content">
          <Experience title={t.sections["04"]} jobs={t.experience} />
          <Projects title={t.sections["05"]} projects={t.projects} />
          <Education title={t.sections["06"]} items={t.education} />
        </div>
      </div>

      <footer className="footer">
        <p>{t.footer}</p>
      </footer>
    </main>
  );
}
