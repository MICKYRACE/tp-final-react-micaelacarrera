import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>Pokédex React</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Inicio</Link>
        <Link to="/pokemons" style={styles.link}>Pokemons</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: "#ffcb05",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { margin: 0, color: "#2a75bb" },
  links: { display: "flex", gap: "15px" },
  link: { textDecoration: "none", color: "#2a75bb", fontWeight: "bold" },
};

export default Navbar;
