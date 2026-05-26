import { ReactNode } from "react";

// 1.ReusabIlity
// i.e. The same component can be used many times with different data.

type ReusableButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export function ReusableButton({ label, onClick, disabled = false }: ReusableButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

// Example usage in App.tsx:
// <ReusableButton label="Add To Cart" onClick={handleAddToCart} />


// 2. ISOLATION
// Each component is responsible only for its own markup and props.

type IsolatedHeaderProps = {
  cartCount: number;
};

export function IsolatedHeader({ cartCount }: IsolatedHeaderProps) {
  return (
    <header className="header">
      <h1>React Product Store</h1>
      <h2>Cart Items: {cartCount}</h2>
    </header>
  );
}

// This header does not depend on any other component state.
// It only receives cartCount from its parent.


// 3. COMPOSABILITY

// Components can be built from smaller pieces.

type CardProps = {
  title: string;
  children: ReactNode;
};

export function Card({ title, children }: CardProps) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function ComposableProductCard({
  title,
  price,
  inStock,
  onAddToCart,
}: {
  title: string;
  price: number;
  inStock: boolean;
  onAddToCart: () => void;
}) {
  return (
    <Card title={title}>
      <p>₹{price}</p>
      {inStock ? <p>Available</p> : <p>Out Of Stock</p>}
      <ReusableButton label="Add To Cart" onClick={onAddToCart} disabled={!inStock} />
    </Card>
  );
}


// 4. MAINTAINABILITY
// Small focused components are easier to read, test, and update.
// App.tsx manages state and business logic, while child components only render UI.

export function MaintainableFooter() {
  return (
    <footer className="footer">
      <p>Built Using React + TypeScript</p>
    </footer>
  );
}

// now If you want, App.tsx can import these components from this file:
// import { IsolatedHeader, ComposableProductCard, MaintainableFooter } from "./components.tsx";
