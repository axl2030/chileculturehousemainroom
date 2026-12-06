import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="chileculturehousemainroom.netlify.app" className="brand">
        <img src="/Flag_of_Chile.svg" alt="Chilean Culture House" />
        Main Room
      </Link>
      <nav>
        <Link to="chileculturehouseholidaysroom.netlify.app">Next Room</Link>
      </nav>
    </header>
  );
}
