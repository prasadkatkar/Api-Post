import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function Product() {
  const [posts, setPosts] = useState([]);
  async function getPost() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    setPosts(data);
  }
  useEffect(() => {
    getPost();
  }, []);
  return (
    <div className="flex flex-wrap justify-center gap-4 pt-4 bg-gray-300">
      {posts.map((post) => (
        <div
          key={post.id}
          className="text-center w-[300px] bg-green-200 p-4 rounded border-2"
        >
          <Link to={`/posts/${post.id}`}>
            <h1 className="font-bold bg-amber-200">{post.title}</h1>
            <p>{post.body}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}
