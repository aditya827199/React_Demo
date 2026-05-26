type ProductCardProps = {
  title: string;
  price: number;
  inStock: boolean;
  onAddToCart: () => void;
};

function ProductCard({ title, price, inStock, onAddToCart }: ProductCardProps) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>₹{price}</p>
      {inStock ? <p>Available</p> : <p>Out Of Stock</p>}
      <button onClick={onAddToCart} disabled={!inStock}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;
