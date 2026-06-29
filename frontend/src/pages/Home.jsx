import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");

      console.log(res.data);

      if (res.data.success) {
        setPosts(res.data.posts);
      }
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-5xl font-bold text-center text-blue-600">
          Welcome to BlogHub 🚀
        </h1>

        <p className="text-center text-gray-500 mt-3 text-lg">
          Read and Share Amazing Blogs
        </p>

        {loading ? (
          <h2 className="text-center mt-16 text-2xl font-semibold">
            Loading Posts...
          </h2>
        ) : posts.length === 0 ? (
          <div className="text-center mt-16">
            <h2 className="text-3xl font-bold">
              😕 No Blogs Available
            </h2>

            <p className="text-gray-500 mt-3">
              Create your first blog from the backend.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;