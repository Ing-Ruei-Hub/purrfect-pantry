import { useEffect, useRef, useState } from 'react';
import SkipLink from './components/SkipLink.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import HomePage from './components/HomePage.jsx';
import TreatsPage from './components/TreatsPage.jsx';
import OrderPage from './components/OrderPage.jsx';
import FaqPage from './components/FaqPage.jsx';
import pages from './data/pages.js';
import './App.css';

// Unknown hashes (including the skip link target) fall back to the home page
function getPageFromHash() {
  const id = window.location.hash.slice(1);
  return pages.some((page) => page.id === id) ? id : 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [orders, setOrders] = useState([]);
  const mainRef = useRef(null);

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getPageFromHash());
      window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    document.title = pages.find((page) => page.id === currentPage).title;
  }, [currentPage]);

  function addOrder(order) {
    setOrders((current) => [...current, order]);
  }

  let pageContent;
  if (currentPage === 'treats') {
    pageContent = <TreatsPage />;
  } else if (currentPage === 'order') {
    pageContent = <OrderPage orders={orders} onAddOrder={addOrder} />;
  } else if (currentPage === 'faq') {
    pageContent = <FaqPage />;
  } else {
    pageContent = <HomePage />;
  }

  return (
    <div className="app">
      <SkipLink mainRef={mainRef} />
      <SiteHeader currentPage={currentPage} />
      <main className="app__main" id="main-content" tabIndex="-1" ref={mainRef}>
        {pageContent}
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
