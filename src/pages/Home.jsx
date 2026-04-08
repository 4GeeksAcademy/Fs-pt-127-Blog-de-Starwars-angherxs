import { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/Card";

export const Home = () => {

	const { store, actions } = useGlobalReducer();
	const navigate = useNavigate();
	const [category, setCategory] = useState("people");

	useEffect(() => {
		if (actions?.loadData) {
			actions.loadData();
		}
	}, []);

	const getData = () => {
		if (category === "people") return store.people;
		if (category === "planets") return store.planets;
		if (category === "vehicles") return store.vehicles;

		
		return [
			...store.people.map(i => ({ ...i, type: "people" })),
			...store.planets.map(i => ({ ...i, type: "planets" })),
			...store.vehicles.map(i => ({ ...i, type: "vehicles" }))
		];
	};

	return (
		<div className="container-fluid text-white">

			<div className="row">

				{/* SIDEBAR */}
				<div className="col-md-2 bg-dark p-3" style={{ minHeight: "100vh" }}>
					<h6 className="text-muted">BROWSE</h6>
					<ul className="list-unstyled">

						<li 
							onClick={() => setCategory("all")}
							style={{ cursor: "pointer", color: category === "all" ? "#FFE81F" : "white" }}
						>
							ALL
						</li>

						<li 
							onClick={() => setCategory("people")}
							style={{ cursor: "pointer", color: category === "people" ? "#FFE81F" : "white" }}
						>
							CHARACTERS
						</li>

						<li 
							onClick={() => setCategory("planets")}
							style={{ cursor: "pointer", color: category === "planets" ? "#FFE81F" : "white" }}
						>
							PLANETS
						</li>

						<li 
							onClick={() => setCategory("vehicles")}
							style={{ cursor: "pointer", color: category === "vehicles" ? "#FFE81F" : "white" }}
						>
							VEHICLES
						</li>

					</ul>
				</div>

				{/* CONTENIDO */}
				<div className="col-md-10 p-4">

					<h4 className="mb-4">BROWSE DATABANK //</h4>

					<div className="row">
						{getData()?.map(item => {

							const type = category === "all" ? item.type : category;

							return (
								<div key={`${type}-${item.uid}`} className="col-md-3 mb-4">
									<Card
										item={item}
										type={type}
										onNavigate={() => navigate(`/${type}/${item.uid}`)}
										onFavorite={() =>
											store.favorites.includes(item.name)
												? actions.removeFavorite(item.name)
												: actions.addFavorite(item.name)
										}
										isFavorite={store.favorites.includes(item.name)}
									/>
								</div>
							);
						})}
					</div>

				</div>

			</div>
		</div>
	);
};