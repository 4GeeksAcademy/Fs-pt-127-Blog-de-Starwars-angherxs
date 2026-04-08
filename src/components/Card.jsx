export const Card = ({ item, type, onFavorite, isFavorite, onNavigate }) => {
  return (
    <div
      className="card text-white"
      style={{
        background: "#111",
        border: "1px solid #222",
        borderRadius: "10px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease"
      }}
      onClick={onNavigate} 
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 0 15px rgba(255,232,31,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >

      {/* IMAGEN */}
      <div style={{ height: "250px", overflow: "hidden" }}>
        <img
          src={`https://starwars-visualguide.com/assets/img/${type}/${item.uid}.jpg`}
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        />
      </div>

      {/* INFO */}
      <div className="card-body text-start">
        <h6 style={{ fontWeight: "bold" }}>
          {item.name}
        </h6>

        <div className="d-flex justify-content-between align-items-center mt-2">

          <button
            className="btn btn-outline-light btn-sm"
            onClick={(e) => {
              e.stopPropagation(); 
              onNavigate();
            }}
          >
            DATASHEET
          </button>

          <button
            className="btn btn-sm"
            style={{
              color: isFavorite ? "red" : "#FFE81F",
              border: "none"
            }}
            onClick={(e) => {
              e.stopPropagation(); 
              onFavorite();
            }}
          >
            {isFavorite ? "♥" : "♡"}
          </button>

        </div>
      </div>
    </div>
  );
};