import './TreatCard.css';

const categoryLabels = {
  crunchy: 'Crunchy',
  soft: 'Soft and chewy',
  catnip: 'Catnip',
};

function TreatCard({ treat }) {
  return (
    <article className="treat-card">
      <p className="treat-card__category">{categoryLabels[treat.category]}</p>
      <h2 className="treat-card__name">{treat.name}</h2>
      <p className="treat-card__description">{treat.description}</p>
      <p className="treat-card__price">${treat.price} per bag</p>
    </article>
  );
}

export default TreatCard;
