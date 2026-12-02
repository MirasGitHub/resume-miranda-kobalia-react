import photo from "../assets/images/miranda.jpeg";

export default function Hero({ lang, hero, contacts }) {
  return (
    <header className="hero card">
      <nav className="lang-switch" aria-label="Language">
        <a href="#en" lang="en" aria-current={lang === "en" ? "page" : undefined}>
          EN
        </a>
        <a href="#ka" lang="ka" aria-current={lang === "ka" ? "page" : undefined}>
          ქა
        </a>
      </nav>

      <div className="hero__avatar">
        <img src={photo} alt={hero.name} />
      </div>

      <div className="hero__info">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__name">{hero.name}</h1>
        <p className="hero__role">
          {hero.role[0]} <span className="text-accent">/</span> {hero.role[1]}
        </p>
        <p className="hero__summary">{hero.summary}</p>
      </div>

      <ul className="hero__contacts">
        {contacts.map((c) => {
          const inner = (
            <>
              <span className="contact__icon">{c.icon}</span>
              {c.label}
            </>
          );
          const external = c.href && c.href.startsWith("http");

          return (
            <li key={c.label}>
              {c.href ? (
                <a
                  className="contact"
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener" : undefined}
                >
                  {inner}
                </a>
              ) : (
                <span className="contact">{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </header>
  );
}
