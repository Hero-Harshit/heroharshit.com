import { useState, useRef, useEffect } from 'react';
import { SOCIAL_LINKS } from './data/socials';
import { EXPERIENCE_LIST } from './data/experience';
import { CERTIFICATE_CATEGORIES, CERTIFICATES, HALL_OF_FAME_IDS } from './data/certificates';

function getColumnCount() {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth <= 700) return 1;
  if (window.innerWidth <= 1080) return 2;
  return 4;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [careerTab, setCareerTab] = useState('experience');
  const [certCategory, setCertCategory] = useState('all');
  const [certQuery, setCertQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);
  const [colCount, setColCount] = useState(getColumnCount);
  const [isWaving, setIsWaving] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);
  const waveTimer = useRef(null);
  const menuRef = useRef(null);

  const triggerWave = () => {
    setIsWaving(false);
    requestAnimationFrame(() => {
      setIsWaving(true);
      if (waveTimer.current) clearTimeout(waveTimer.current);
      waveTimer.current = setTimeout(() => setIsWaving(false), 1100);
    });
  };

  useEffect(() => {
    const interval = setInterval(triggerWave, 60000);
    return () => {
      clearInterval(interval);
      if (waveTimer.current) clearTimeout(waveTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onResize = () => setColCount(getColumnCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const filteredCerts = CERTIFICATES.filter((cert) => {
    const matchesCat = certCategory === 'all' || cert.category === certCategory;
    const q = certQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      cert.title.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  }).sort((a, b) => {
    const aIdx = HALL_OF_FAME_IDS.indexOf(a.id);
    const bIdx = HALL_OF_FAME_IDS.indexOf(b.id);
    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
    if (aIdx !== -1) return -1;
    if (bIdx !== -1) return 1;
    return 0;
  });

  const getAssetUrl = (file) => `/Assets/${encodeURIComponent(file)}`;

  const masonryColumns = Array.from({ length: colCount }, () => []);
  filteredCerts.forEach((cert, idx) => {
    masonryColumns[idx % colCount].push(cert);
  });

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
          className={`logo${isWaving ? ' is-waving' : ''}`}
          onClick={() => navigateTo('home')}
          onMouseEnter={triggerWave}
          type="button"
        >
          <span className="peeking-cat" aria-hidden="true">
            <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Cat Ears */}
              <path d="M12 22 L15 5 L27 16 Z" fill="#FFFDF5" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
              <path d="M52 22 L49 5 L37 16 Z" fill="#FFFDF5" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
              {/* Inner Pink Ears */}
              <path d="M16 18 L17.5 9.5 L24 16 Z" fill="#FF8FAB" />
              <path d="M48 18 L46.5 9.5 L40 16 Z" fill="#FF8FAB" />
              {/* Cat Head */}
              <path d="M10 34 C10 19, 20 14, 32 14 C44 14, 54 19, 54 34 Z" fill="#FFFDF5" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
              {/* Blinking Eyes */}
              <g className="cat-eyes">
                <circle cx="24" cy="25" r="2.6" fill="#000" />
                <circle cx="40" cy="25" r="2.6" fill="#000" />
                <circle cx="24.9" cy="24.1" r="0.85" fill="#FFF" />
                <circle cx="40.9" cy="24.1" r="0.85" fill="#FFF" />
              </g>
              {/* Cute Blush */}
              <ellipse cx="18.5" cy="28.5" rx="2.6" ry="1.5" fill="#FF8FAB" opacity="0.75" />
              <ellipse cx="45.5" cy="28.5" rx="2.6" ry="1.5" fill="#FF8FAB" opacity="0.75" />
              {/* Nose & Mouth */}
              <polygon points="32,27.5 30,25.5 34,25.5" fill="#FF70A6" />
              <path d="M28.5 29.5 Q30.2 31.2 32 29.5 Q33.8 31.2 35.5 29.5" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none" />
              {/* Little Paws */}
              <ellipse cx="20" cy="35" rx="4.5" ry="3" fill="#FFFDF5" stroke="#000" strokeWidth="2.5" />
              <ellipse cx="44" cy="35" rx="4.5" ry="3" fill="#FFFDF5" stroke="#000" strokeWidth="2.5" />
            </svg>
          </span>
          <span className="logo-text" aria-label="Hero Harshit">
            {'Hero Harshit'.split('').map((ch, idx) => (
              <span
                key={idx}
                className="logo-char"
                style={{ '--char-i': idx }}
                aria-hidden="true"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
        </button>

        <div ref={menuRef}>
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
                className={`nav-dropdown-item${currentPage === 'socials' ? ' active' : ''}`}
                onClick={() => navigateTo('socials')}
                role="menuitem"
              >
                Socials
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
        </div>
      </nav>

      {currentPage === 'home' && (
        <main className="hub-container" aria-label="Home page" />
      )}

      {currentPage === 'socials' && (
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
        <main className="career-container" aria-label="Career page">
          <div className="career-tabs" role="tablist" aria-label="Career sections">
            {[
              { id: 'experience', label: 'Experience' },
              { id: 'projects', label: 'Projects' },
              { id: 'certificates', label: 'Certificates' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={careerTab === tab.id}
                className={`career-tab-btn${careerTab === tab.id ? ' active' : ''}`}
                onClick={() => setCareerTab(tab.id)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <section className="career-panel" role="tabpanel">
            {careerTab === 'experience' && (
              <div className="exp-list">
                {EXPERIENCE_LIST.map((exp) => (
                  <article
                    key={exp.id}
                    className={`exp-card${exp.isActive ? ' exp-card--active' : ''}`}
                    style={{ '--exp-accent': exp.accentColor }}
                  >
                    <div className="exp-badges">
                      <span className={`exp-type-badge${exp.isActive ? ' active' : ''}`}>
                        {exp.isActive ? (
                          <>
                            <span className="exp-active-dot" aria-hidden="true" />
                            <span>Active</span>
                          </>
                        ) : (
                          exp.type
                        )}
                      </span>
                      <span className="exp-period">{exp.period}</span>
                    </div>

                    <div className="exp-title-group">
                      <h2 className="exp-role">{exp.role}</h2>
                      <p className="exp-company">{exp.company}</p>
                      <span className="exp-location">{exp.location}</span>
                    </div>

                    {exp.oneLiner && <p className="exp-one-liner">{exp.oneLiner}</p>}

                    <div className="exp-skills">
                      {exp.skills.slice(0, 4).map((skill) => (
                        <span key={skill} className="exp-skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
            {careerTab === 'projects' && (
              <div className="career-placeholder">
                <h2>Projects</h2>
                <p>Ready for your projects.</p>
              </div>
            )}
            {careerTab === 'certificates' && (
              <div className="cert-section">
                <div className="cert-hud-bar">
                  <div className="cert-hud-stat">
                    <span className="cert-hud-dot" aria-hidden="true" />
                    <span>{filteredCerts.length} CREDENTIALS ON WALL</span>
                  </div>
                  <input
                    type="search"
                    className="cert-search"
                    placeholder="Search certificates, badges, or issuers..."
                    value={certQuery}
                    onChange={(e) => setCertQuery(e.target.value)}
                    aria-label="Search certificates"
                  />
                </div>

                <div className="cert-toolbar">
                  <div className="cert-filters" role="tablist" aria-label="Certificate categories">
                    {CERTIFICATE_CATEGORIES.map((cat) => {
                      const count =
                        cat.id === 'all'
                          ? CERTIFICATES.length
                          : CERTIFICATES.filter((c) => c.category === cat.id).length;
                      return (
                        <button
                          key={cat.id}
                          role="tab"
                          aria-selected={certCategory === cat.id}
                          className={`cert-filter-btn${certCategory === cat.id ? ' active' : ''}`}
                          onClick={() => setCertCategory(cat.id)}
                          type="button"
                        >
                          {cat.label} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {filteredCerts.length === 0 ? (
                  <div className="cert-empty">
                    <p>No credentials match "{certQuery}".</p>
                  </div>
                ) : (
                  <div className="cert-masonry">
                    {masonryColumns.map((col, colIdx) => (
                      <div key={colIdx} className="cert-masonry-col">
                        {col.map((cert) => {
                          const url = getAssetUrl(cert.file);
                          const isFeatured = HALL_OF_FAME_IDS.includes(cert.id);
                          return (
                            <button
                              key={cert.id}
                              type="button"
                              className={`cert-card${isFeatured ? ' cert-card--featured' : ''}`}
                              onClick={() => setSelectedCert(cert)}
                            >
                              <div className="cert-thumb">
                                <img src={url} alt={cert.title} loading="lazy" />
                              </div>

                              <div className="cert-body">
                                <div className="cert-meta">
                                  <span className="cert-issuer">{cert.issuer}</span>
                                </div>
                                <h3 className="cert-title">{cert.title}</h3>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>

          {selectedCert && (
            <div
              className="cert-modal-overlay"
              onClick={() => setSelectedCert(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
            >
              <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cert-modal-header">
                  <div>
                    <span className="cert-modal-issuer">{selectedCert.issuer}</span>
                    <h3 className="cert-modal-title">{selectedCert.title}</h3>
                  </div>

                  <div className="cert-modal-actions">
                    <a
                      href={getAssetUrl(selectedCert.file)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-modal-open"
                    >
                      Open File
                    </a>
                    <button
                      type="button"
                      className="cert-modal-close"
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close preview"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <div className="cert-modal-content">
                  {selectedCert.type === 'image' ? (
                    <img
                      src={getAssetUrl(selectedCert.file)}
                      alt={selectedCert.title}
                    />
                  ) : (
                    <iframe
                      src={getAssetUrl(selectedCert.file)}
                      title={selectedCert.title}
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      )}
    </>
  );
}

export default App;
