import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const PostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  // ==========================
  // Fetch Single Post
  // ==========================
  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setPost(res.data.post);
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Fetch Comments
  // ==========================
  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data.comments);
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Add Comment
  // ==========================
  const addComment = async () => {
    if (!comment.trim()) {
      return alert("Please write a comment");
    }

    try {
      await API.post(`/comments/${id}`, {
        comment,
      });

      setComment("");
      fetchComments();

      alert("✅ Comment Added Successfully");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Comment Failed");
    }
  };

  // ==========================
  // Delete Blog
  // ==========================
  const deletePost = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      const res = await API.delete(`/posts/${id}`);

      if (res.data.success) {
        alert("✅ Blog Deleted Successfully");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  if (!post) {
    return (
      <>
        <Navbar />
        <h1 className="text-center text-4xl mt-20 font-bold">
          Loading...
        </h1>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto mt-10 mb-10 bg-white shadow-xl rounded-xl p-8">

        {/* Title */}
        <h1 className="text-5xl font-bold text-gray-800">
          {post.title}
        </h1>

        {/* Author */}
        <div className="flex justify-between items-center mt-4">
          <p className="text-gray-500">
            ✍️ {post.author?.username}
          </p>

          <p className="text-gray-400">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>

        <hr className="my-6" />

        {/* Blog Content */}
        <p className="leading-8 text-lg whitespace-pre-wrap text-gray-700">
          {post.content}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <Link
            to={`/edit-post/${post._id}`}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-lg"
          >
            ✏️ Edit Blog
          </Link>

          <button
            onClick={deletePost}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
          >
            🗑️ Delete Blog
          </button>

        </div>

        <hr className="my-10" />

        {/* Comment Section */}
        <h2 className="text-3xl font-bold">
          💬 Comments ({comments.length})
        </h2>

        <textarea
          rows="4"
          className="border w-full mt-5 p-4 rounded-lg"
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button
          onClick={addComment}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mt-4"
        >
          Add Comment
        </button>

        <div className="mt-10">

          {comments.length === 0 ? (
            <p className="text-gray-500">
              No Comments Yet
            </p>
          ) : (
            comments.map((item) => (
              <div
                key={item._id}
                className="bg-gray-100 rounded-xl p-5 mb-5"
              >
                <h3 className="font-bold text-lg">
                  👤 {item.user?.username}
                </h3>

                <p className="mt-3 text-gray-700">
                  {item.comment}
                </p>

                <p className="text-xs text-gray-500 mt-3">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          )}

        </div>

      </div>
    </>
  );
};

export default PostDetails;