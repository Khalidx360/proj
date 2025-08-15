import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div
      style={{
        width: "200px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        overflow: "hidden",
        textAlign: "center",
        background: "#fff",
      }}
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"}
        alt={movie.Title}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <div style={{ padding: "10px" }}>
        <h3 style={{ fontSize: "16px", margin: "5px 0" }}>{movie.Title}</h3>
        <p style={{ fontSize: "14px", color: "#555" }}>{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
