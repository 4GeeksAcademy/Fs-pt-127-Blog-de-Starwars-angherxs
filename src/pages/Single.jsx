import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSingle } from "../services/swapi";

export const Single = () => {

  const { type, id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getSingle(type, id).then(setData);
  }, [type, id]);

  if (!data) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container-fluid text-white p-4">

      {/* 🔥 PARTE SUPERIOR */}
      <div className="row mb-4">

        {/* IMAGEN */}
        <div className="col-md-6">
          <img
            src={`https://starwars-visualguide.com/assets/img/${type}/${id}.jpg`}
            onError={(e) => e.target.src = "https://picsum.photos/600/400"}
            className="img-fluid"
            style={{ borderRadius: "10px" }}
          />
        </div>

        {/* INFO */}
        <div className="col-md-6 d-flex flex-column justify-content-center">

          <h1 style={{ color: "#FFE81F" }}>{data.name}</h1>

          <p style={{ opacity: 0.7 }}>
            Información del personaje en el universo Star Wars.
          </p>

        </div>
      </div>

      {/* 🔥 DETALLES EN COLUMNAS */}
      <div className="row text-center">

        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="col-md-3 mb-3">

            <h6 style={{ color: "#FFE81F" }}>
              {key.toUpperCase()}
            </h6>

            <p>{value}</p>

          </div>
        ))}

      </div>

      {/* BOTÓN */}
      <div className="text-center mt-4">
        <Link to="/">
          <button className="btn btn-warning">
            ⬅ Volver
          </button>
        </Link>
      </div>

    </div>
  );
};