import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MdEmail } from "react-icons/md";

export function SinglePostPage() {
  const [post, setPost] = useState(null);
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const [commentLoading, setCommentLoading] = useState(false);

  async function getPost() {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    );
    const data = await response.json();
    setPost(data);
    await getComments();
  }
  useEffect(() => {
    getPost();
  }, [id]);

  async function getComments() {
    setCommentLoading(true);
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}/comments`
    );
    const data = await response.json();
    setComments(data);
    setCommentLoading(false);
  }

  return (
    <div className="w-full flex flex-col items-center mt-6 mb-6">
      <h1 className="font-bold mb-4 text-2xl text-blue-800">Post Details...</h1>
      {post !== null ? (
        <div className="text-center border-2 w-[500px] items-center rounded-2xl">
          <h1 className="font-bold text-xl bg-pink-200 rounded-t-2xl p-2">
            {post.title}
          </h1>
          <p className="bg-red-300 rounded-b-2xl p-4">{post.body}</p>
        </div>
      ) : (
        <p className="text-4xl">Loading...</p>
      )}
      <h4 className="font-semibold text-[20px]">Comments :</h4>
      <p>{commentLoading ? "Feaching Comments....." : ""}</p>
      <div className="text-center w-[500px] flex flex-col gap-3">
        {comments.map((comment) => (
          <div className="border-2 rounded-2xl" key={comment.id}>
            <h2 className="text-lg bg-amber-100 rounded-t-2xl">
              {comment.name}
            </h2>
            <h2 className="text-base flex items-center justify-center gap-2">
              <MdEmail className="" />
              {comment.email}
            </h2>
            <p className="text-sm">{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
