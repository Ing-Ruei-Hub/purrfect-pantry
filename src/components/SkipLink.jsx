import './SkipLink.css';

function SkipLink({ mainRef }) {
  // Following the href would change the hash and break hash routing, so focus main directly
  function handleClick(event) {
    event.preventDefault();
    mainRef.current.focus();
  }

  return (
    <a className="skip-link" href="#main-content" onClick={handleClick}>
      Skip to content
    </a>
  );
}

export default SkipLink;
