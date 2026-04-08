import { Link } from "react-router-dom";
import { FavoritesDropdown } from "./FavoritesDropdown";

export const Navbar = () => {
	return (
		<nav className="navbar px-4" style={{ background: "#000" }}>

			{/* LOGO / TITULO */}
			<Link to="/" style={{ textDecoration: "none" }}>
				<span
					className="navbar-brand mb-0 h1"
					style={{
						color: "#FFE81F",
						fontWeight: "bold",
						letterSpacing: "2px"
					}}
				>
					⭐ STAR WARS BLOG
				</span>
			</Link>

			{/* FAVORITOS */}
			<div className="ml-auto">
				<FavoritesDropdown />
			</div>

		</nav>
	);
};