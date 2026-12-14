import SiteNav from './SiteNav.jsx';
import './SiteHeader.css';

function SiteHeader({ currentPage }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="#home">Purrfect Pantry</a>
        <SiteNav currentPage={currentPage} />
      </div>
    </header>
  );
}

export default SiteHeader;
