import { useState } from 'react';
import TreatCard from './TreatCard.jsx';
import treats, { categories } from '../data/treats.js';
import './TreatsPage.css';

function TreatsPage() {
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('all');

  const search = searchText.trim().toLowerCase();
  const shownTreats = treats.filter((treat) => {
    const matchesCategory = category === 'all' || treat.category === category;
    const matchesSearch = !search
      || treat.name.toLowerCase().includes(search)
      || treat.description.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <h1 className="page-title">Our treats</h1>
      <p className="page-intro">Search by name or flavor, or narrow the list by texture.</p>

      <form className="treat-filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="treat-filters__field">
          <label className="treat-filters__label" htmlFor="treat-search">Search treats</label>
          <input
            className="treat-filters__input"
            type="search"
            id="treat-search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>
        <div className="treat-filters__field">
          <label className="treat-filters__label" htmlFor="treat-category">Texture</label>
          <select
            className="treat-filters__input"
            id="treat-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </div>
      </form>

      <p className="treats-page__count" aria-live="polite">
        Showing {shownTreats.length} of {treats.length} treats
      </p>

      {shownTreats.length > 0 ? (
        <ul className="treat-list">
          {shownTreats.map((treat) => (
            <li className="treat-list__item" key={treat.id}>
              <TreatCard treat={treat} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="treats-page__empty">No treats match your search. Try another word or texture.</p>
      )}

      <p className="treats-page__order">
        Found a favorite? <a className="text-link" href="#order">Place an order</a>
      </p>
    </>
  );
}

export default TreatsPage;
