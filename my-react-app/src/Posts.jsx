import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]); // to store the API data

  useEffect(() => {
    // fetch the API when component loads
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json()) // convert response to JSON
      .then((data) => setPosts(data)) // save data into state
      .catch((error) => console.log("Error:", error)); // error handling
  }, []); // empty array = run only once

  return (
    <div>
      <h2>Posts Data</h2>

      {posts.map((item) => (
        <div key={item.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
