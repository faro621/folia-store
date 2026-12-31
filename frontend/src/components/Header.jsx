import "./Header.css";

function Header({ cartCount }) {
  return (
    <header className="header">

      <a href="/" className="logo">
        FOLIA
      </a>

      <nav className="navigation">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/shop">Shop</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      <div className="header-actions">
        <button type="button">Search</button>
        <button type="button">Account</button>

        <button type="button">
          Cart ({cartCount})
        </button>
      </div>

    </header>
  );
}

export default Header;
