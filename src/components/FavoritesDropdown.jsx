import useGlobalReducer from "../hooks/useGlobalReducer";

export const FavoritesDropdown = () => {

	const { store, actions } = useGlobalReducer();

	return (
		<div className="dropdown">
			<button
				className="btn btn-warning dropdown-toggle"
				data-bs-toggle="dropdown"
			>
				Favoritos ({store.favorites.length})
			</button>

			<ul className="dropdown-menu dropdown-menu-end">
				{store.favorites.map((fav, i) => (
					<li key={i} className="d-flex justify-content-between px-2">
						{fav}
						<span
							style={{ cursor: "pointer" }}
							onClick={() => actions.removeFavorite(fav)}
						>
							❌
						</span>
					</li>
				))}
			</ul>
		</div>
	);
};