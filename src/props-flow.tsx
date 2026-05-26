// =============================================================================
// PROPS FLOW IN REACT
// =============================================================================
// "Props are the inputs — like arguments to a function. Props flow DOWN from
// parent to child. A component cannot modify its own props. Props are read-only."
// =============================================================================

import { useState } from "react";

// =============================================================================
// 1. FLOW DOWN ONLY
// =============================================================================
// Data flows DOWNWARD from parent (App) to child (Header, ProductCard, Footer).
// A child component CANNOT send data UP to its parent.
// Data goes: App → Header, ProductCard, Footer (one direction only)

type HeaderProps = {
  cartCount: number;
};

function Header({ cartCount }: HeaderProps) {
  return (
    <header className="header">
      <h1>React Product Store</h1>
      {/* 
        FLOW DOWN ONLY: cartCount came from App.tsx parent.
        Header displays it but does NOT create or modify it.
        This value flows DOWN from parent → child.
      */}
      <h2>Cart Items: {cartCount}</h2>
    </header>
  );
}

// =============================================================================
// 2. READ-ONLY INSIDE CHILD
// =============================================================================
// Props are READ-ONLY. The child cannot modify them.
// If ProductCard tries: cartCount++  → ERROR (cannot assign to read-only)

type ProductCardProps = {
  title: string;
  price: number;
  inStock: boolean;
  onAddToCart: () => void;
};

function ProductCard({ title, price, inStock, onAddToCart }: ProductCardProps) {
  // ❌ WRONG: cannot do this
  // title = "iPhone 20";  // ERROR: cannot modify read-only prop
  // price = 50000;        // ERROR: cannot modify read-only prop

  return (
    <div className="card">
      {/* 
        READ-ONLY: These props (title, price, inStock) are received from parent.
        ProductCard can READ them and display them, but CANNOT change them.
        Props are immutable inputs to this component.
      */}
      <h2>{title}</h2>
      <p>₹{price}</p>
      {inStock ? <p>Available</p> : <p>Out Of Stock</p>}

      {/* 
        If we try to modify props:
        ❌ This is WRONG:
        onClick={() => {
          price = 99999;  // ERROR! Cannot modify prop
          onAddToCart();  // This function also cannot be modified
        }}
      */}

      <button onClick={onAddToCart} disabled={!inStock}>
        Add To Cart
      </button>
    </div>
  );
}

// =============================================================================
// 3. CALLBACKS COMMUNICATE UP
// =============================================================================
// Child components CANNOT send data up directly.
// But they CAN call callback functions passed down by the parent.
// Callbacks allow child → parent communication.

type ChildButtonProps = {
  label: string;
  // ✅ onAddToCart is a CALLBACK FUNCTION from parent
  // Child receives it and can CALL it, but not MODIFY it
  onAddToCart: () => void;
};

function ChildButton({ label, onAddToCart }: ChildButtonProps) {
  return (
    <button
      onClick={() => {
        console.log("Button clicked!");
        // ✅ CORRECT: Child calls the parent's callback function
        onAddToCart();
        // This triggers the parent's handleAddToCart function
      }}
    >
      {label}
    </button>
  );
}

// =============================================================================
// 4. COMPLETE EXAMPLE: PARENT COMPONENT SHOWING ALL THREE
// =============================================================================

export function PropsFlowExample() {
  // STATE IN PARENT
  const [cartCount, setCartCount] = useState(0);

  // CALLBACK FUNCTION IN PARENT
  // This function is passed DOWN to child components
  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <>
      {/* 
        FLOW DOWN ONLY:
        cartCount is created in App and passed DOWN to Header.
        Header receives it as a prop and displays it.
      */}
      <Header cartCount={cartCount} />

      <div className="products-container">
        {/* 
          FLOW DOWN ONLY + READ-ONLY:
          - title, price, inStock flow DOWN from App to ProductCard
          - ProductCard receives them as read-only props
          - ProductCard cannot modify them
          - ProductCard can only READ and DISPLAY them
        */}
        <ProductCard
          title="iPhone 15"
          price={79999}
          inStock={true}
          // ✅ CALLBACKS COMMUNICATE UP:
          // handleAddToCart is passed DOWN to ProductCard
          // When user clicks "Add To Cart", it calls this function
          // This updates state in App (the parent)
          onAddToCart={handleAddToCart}
        />

        <ProductCard
          title="Samsung S24"
          price={69999}
          inStock={false}
          onAddToCart={handleAddToCart}
        />

        <ProductCard
          title="MacBook Air"
          price={99999}
          inStock={true}
          onAddToCart={handleAddToCart}
        />
      </div>

      {/* 
        COMPLETE FLOW:
        1. App has cartCount state
        2. App passes cartCount DOWN to Header (flow down only)
        3. Header reads cartCount (read-only) and displays it
        4. App passes handleAddToCart DOWN to each ProductCard (flow down only)
        5. ProductCard receives title, price, inStock (read-only)
        6. When user clicks button, ProductCard CALLS handleAddToCart
        7. handleAddToCart updates cartCount in App (callback communicates up)
        8. React re-renders App, Header receives NEW cartCount
        9. Header displays updated cartCount
      */}
    </>
  );
}