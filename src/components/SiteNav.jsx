import { useEffect, useState } from 'react';
import pages from '../data/pages.js';
import './SiteNav.css';

function SiteNav({ currentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <nav className={isMenuOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Main">
      <button
        className="site-nav__toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="site-nav-list"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span aria-hidden="true">☰</span> Menu
      </button>
      <ul className="site-nav__list" id="site-nav-list">
        {pages.map((page) => {
          const isCurrent = page.id === currentPage;
          return (
            <li className="site-nav__item" key={page.id}>
              <a
                className={isCurrent ? 'site-nav__link site-nav__link--current' : 'site-nav__link'}
                href={`#${page.id}`}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {page.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default SiteNav;
