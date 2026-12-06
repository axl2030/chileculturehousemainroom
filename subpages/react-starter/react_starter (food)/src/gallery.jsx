import { Link } from "react-router-dom";
import Hero from "./Hero";
import paintings from "./data.json";

export default function Gallery() {
  return (
    <>
      <Hero />
      <div className="Gallery">
        {paintings.map((p, i) => (
          <Link key={p.title} to={`/painting/${i}`}>
            <img height={348.5} src={p.image} alt={p.title} />
          </Link>
        ))}
      </div>
    </>
  );
}
