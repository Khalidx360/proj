import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          marginRight: "8px",
          width: "250px",
        }}
      />
      <button type="submit" style={{ padding: "8px 12px", fontSize: "16px" }}>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
