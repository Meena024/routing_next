import { Link } from "react-router-dom";

export default function Products() {
  return (
    <>
      <h2>Products Page</h2>
      <p>This is a placeholder for the products page.</p>

      <ul>
        {[...Array(10)].map((_, i) => (
          <li key={i + 1}>
            <Link to={`/products/${i + 1}`}>Product {i + 1}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
