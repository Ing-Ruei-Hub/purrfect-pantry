import './SiteFooter.css';

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <section className="site-footer__section">
          <h2 className="site-footer__title">Visit our shop</h2>
          <address className="site-footer__address">
            45 Maple Street<br />
            Somerville, MA 02143
          </address>
        </section>
        <section className="site-footer__section">
          <h2 className="site-footer__title">Hours</h2>
          <p className="site-footer__text">Tuesday to Sunday<br />10 a.m. to 6 p.m.</p>
        </section>
      </div>
      <p className="site-footer__copy">© 2026 Purrfect Pantry. Baked fresh for happy cats.</p>
    </footer>
  );
}

export default SiteFooter;
