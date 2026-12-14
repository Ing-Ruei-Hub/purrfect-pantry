import './AccordionItem.css';

function AccordionItem({ id, title, isOpen, onToggle, children }) {
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className="accordion-item">
      <h2 className="accordion-item__heading">
        <button
          className="accordion-item__button"
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="accordion-item__title">{title}</span>
          <span className="accordion-item__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
        </button>
      </h2>
      <div
        className="accordion-item__panel"
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
      >
        <p className="accordion-item__text">{children}</p>
      </div>
    </div>
  );
}

export default AccordionItem;
