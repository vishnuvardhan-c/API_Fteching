import React, {useEffect, useState} from 'react'

const Dummypost = () => {

const [posts, setPosts] = useState([]);

useEffect(()=>{
fetch("https://jsonplaceholder.typicode.com/posts")
.then((response)=> response.json())
.then((data)=> setPosts(data))
.catch((error)=> console.log("Error", error))
}, [])
  return (
    <div>
      <h2>Post Data</h2>
      {posts.map((item)=>(
        <div key= {item.id} style={{ border: "1px solid black", margin: "10px", padding: "10px"} }>
           
           <h3>{item.title}</h3>
           <p>{item.body}</p>
            </div>

      ))}
    </div>
  )
}

export default Dummypost
