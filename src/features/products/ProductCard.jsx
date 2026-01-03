import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div
      className="border rounded p-4 shadow hover:shadow-lg transition"
      role="listitem"
    >
      <img
        src={product.image}
        alt={`Image of ${product.title}`}
        className="h-40 mx-auto object-contain"
      />

      <h3 className="mt-2 font-semibold text-sm line-clamp-2">
        {product.title}
      </h3>

      <p className="font-bold mt-1">${product.price}</p>

      <Link
        to={`/product/${product.id}`}
        aria-label={`View details of ${product.title}`}
        className="inline-block mt-2 text-blue-600 text-sm"
      >
        View Details
      </Link>
    </div>
  );
}

export default ProductCard;
