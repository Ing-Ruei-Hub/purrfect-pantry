import heroImage from '../assets/hero.svg';
import './HomePage.css';

const promises = [
  { title: 'Real ingredients', text: 'Meat or fish always comes first. No corn, wheat, or artificial colors.' },
  { title: 'Baked every morning', text: 'Small batches, baked in our Somerville kitchen the day you order.' },
  { title: 'Cat approved', text: 'Every new recipe is taste-tested by our shop cats, Waffles and Fig.' },
];

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Handmade treats your cat will thank you for</h1>
          <p className="hero__text">
            Fresh, simple, and full of flavor. Pick a favorite, order online, and pick it up tomorrow.
          </p>
          <a className="call-to-action" href="#treats">Browse our treats</a>
        </div>
        <img
          className="hero__image"
          src={heroImage}
          alt="Illustration of a happy orange cat sitting beside a plate of cookies"
          width="600"
          height="450"
        />
      </section>

      <section className="promises" aria-labelledby="promises-title">
        <h2 className="promises__title" id="promises-title">Our promise</h2>
        <ul className="promises__list">
          {promises.map((promise) => (
            <li className="promise" key={promise.title}>
              <h3 className="promise__title">{promise.title}</h3>
              <p className="promise__text">{promise.text}</p>
            </li>
          ))}
        </ul>
        <p className="promises__more">
          Have a question? <a className="text-link" href="#faq">Read our FAQ</a>
        </p>
      </section>
    </>
  );
}

export default HomePage;
