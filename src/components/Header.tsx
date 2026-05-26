type HeaderProps = {
  cartCount: number;
};

function Header({ cartCount }: HeaderProps) {
  return (
    <header className="header">
      <h1>React Product Store</h1>
      <h2>Cart Items: {cartCount}</h2>
    </header>
  );
}

export default Header;
