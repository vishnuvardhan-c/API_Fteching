import React, { useEffect, useState } from "react";
import "./Photos.css";

const Photos = () => {
  const [photos, setPhotos] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const photosPerPage = 20;

  const fetchPhotos = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/photos");
      const data = await res.json();
      setPhotos(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const filtered = photos.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const lastIndex = page * photosPerPage;
  const firstIndex = lastIndex - photosPerPage;
  const currentPhotos = filtered.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filtered.length / photosPerPage);

  return (
    <div className="photos-container">

      <h1 className="main-title">📸 Amazing Photo Gallery</h1>

      {/* Search box */}
      <input
        type="text"
        className="search-box"
        placeholder="Search beautiful photos..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* Grid */}
      <div className="photos-grid">
        {currentPhotos.map((item) => (
          <div className="photo-card fade-in" key={item.id}>
            <img
              src={`https://picsum.photos/seed/${item.id}/300`}
              alt={item.title}
              className="photo-img"
            />
            <p className="photo-title">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          className="page-btn"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          ⬅ Previous
        </button>

        <span className="page-info">
          Page {page} of {totalPages}
        </span>

        <button
          className="page-btn"
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default Photos;
