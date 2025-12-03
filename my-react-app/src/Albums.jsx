import React, { useEffect, useState } from "react";

const Albums = () => {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/albums")
      .then((response) => response.json())
      .then((data) => setAlbums(data))
      .catch((error) => console.log("Error:", error));
  }, []);

  return (
    <div>
      <h2>Albums Data</h2>

      {albums.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>Album ID: {item.id}</h3>
          <p>Title: {item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default Albums;
