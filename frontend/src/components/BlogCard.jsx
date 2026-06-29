import { Link } from "react-router-dom";

const BlogCard = ({ post }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden">

      {/* Blog Body */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          {post.title}
        </h2>

        <p className="text-gray-600 leading-7">
          {post.content.length > 120
            ? post.content.substring(0, 120) + "..."
            : post.content}
        </p>

        <div className="mt-5 flex justify-between items-center">

          <div>
            <p className="text-sm text-gray-500">
              ✍️ {post.author?.username}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>

          <Link
            to={`/post/${post._id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Read More →
          </Link>

        </div>

      </div>

    </div>
  );
};

export default BlogCard;