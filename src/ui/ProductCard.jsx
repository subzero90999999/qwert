export default function ProductCard({ product }) {
  return (
    <div className="rounded-xl border p-5 text-center shadow-md">
      <h2 className="text-xl font-semibold mb-2">
        {product.name_product}
      </h2>
      <p className="text-green-500 text-lg font-medium">
        {product.price} $
      </p>
    </div>
  );
}