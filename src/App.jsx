import { useState, useRef } from 'react';
import { SOCIAL_LINKS } from './data/socials';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  const handleCardClick = (e, item) => {
    if (!item.isLive || item.url === '#') {
      e.preventDefault();
      setToastMsg(`${item.name} link will be added soon!`);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastMsg(''), 2600);
    }
  };

  return (
    <>
      <nav className="navbar">
        <button
          className="logo"
          onClick={() => navigateTo('home')}
          type="button"
        >
          Hero Harshit
        </button>

        <button
          className={`hamburger${isMenuOpen ? ' active' : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        {isMenuOpen && (
          <div className="nav-dropdown" role="menu">
            <button
              className={`nav-dropdown-item${currentPage === 'home' ? ' active' : ''}`}
              onClick={() => navigateTo('home')}
              role="menuitem"
            >
              Home
            </button>
            <button
              className={`nav-dropdown-item${currentPage === 'career' ? ' active' : ''}`}
              onClick={() => navigateTo('career')}
              role="menuitem"
            >
              Career
            </button>
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <main className="hub-container">
        <header className="hub-hero">
          <h1 className="hub-title">You can find my digital footprints here...</h1>
        </header>

        <section className="social-grid" aria-label="Social and platform links">
          {SOCIAL_LINKS.map((item) => {
            const isExternal = item.isLive && item.url.startsWith('http');
            return (
              <a
                key={item.id}
                href={item.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleCardClick(e, item)}
                className={`social-card${item.isLive ? '' : ' social-card--pending'}`}
                style={{ '--brand-color': item.brandColor }}
              >
                <div className="social-card-top">
                  <div className="social-icon-wrap">
                    {item.icon}
                  </div>
                  <span className={`social-status${item.isLive ? ' live' : ''}`}>
                    {item.isLive ? (item.ctaLabel || 'Open') : 'Link soon'}
                  </span>
                </div>

                <div className="social-card-body">
                  <div className="social-card-heading">
                    <h2>{item.name}</h2>
                    <span className="social-accent-bar" aria-hidden="true" />
                    {item.subtag && <span className="social-subtag">{item.subtag}</span>}
                    {item.handle && <span className="social-handle">{item.handle}</span>}
                  </div>
                  {item.description && <p className="social-desc">{item.description}</p>}
                  {item.stats && item.stats.length > 0 && (
                    <div className="social-stats" aria-label={`${item.name} stats`}>
                      {item.stats.map((stat) => (
                        <div key={stat.label} className="social-stat-tile">
                          <span className="social-stat-value">{stat.value}</span>
                          <span className="social-stat-label">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </section>

        {toastMsg && (
          <div className="hub-toast" role="status" aria-live="polite">
            {toastMsg}
          </div>
        )}
        </main>
      )}

      {currentPage === 'career' && (
        <main className="career-container" aria-label="Career page" />
      )}
    </>
  );
}

export default App;
