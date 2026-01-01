import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();

  return (
    <div
      style={{
        border: "2px solid black",
        padding: "20px",
        maxWidth: "400px",
        margin: "20px auto",
        textAlign: "center",
      }}
    >
      <h2>Product {id} details page — content coming soon!</h2>
    </div>
  );
}
