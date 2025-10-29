import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function PostSubmit() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  async function submitPost() {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/`,
      {
        method: "POST",
        body: JSON.stringify({
          title: title,
          body: body,
          userId: 1,
        }),
        headers: {
          "content-type": "application/json; charset=UTF-8",
        },
      }
    );
    const newPost = await response.json();
    navigate(`/posts/${newPost.id}`);
    console.log(newPost);
  }

  return (
    <div className="bg-gray-400 h-screen flex flex-col items-center sticky top-0 border-r-4">
      <input
        className="bg-white m-3 p-2"
        type="text"
        placeholder="Add Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="bg-white m-3 p-2"
        type="text"
        placeholder="Add Description"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button className="bg-blue-600 p-1 cursor-" onClick={submitPost}>
        Submit
      </button>
    </div>
  );
}
