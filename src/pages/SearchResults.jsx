import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";


export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";

  const results = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Results for "{query}"</h2>
      {results.length === 0 && <p>No products found.</p>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {results.map((p) => (
          <div key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}



