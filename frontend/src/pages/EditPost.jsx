import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);

      setFormData({
        title: res.data.post.title,
        content: res.data.post.content,
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put(`/posts/${id}`, formData);

      if (res.data.success) {
        alert("✅ Blog Updated Successfully");
        navigate(`/post/${id}`);
      }

    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <form
          onSubmit={handleUpdate}
          className="bg-white shadow-lg rounded-xl p-8"
        >
          <h1 className="text-3xl font-bold mb-6">
            Edit Blog
          </h1>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="border w-full p-3 rounded mb-5"
          />

          <textarea
            rows="10"
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="border w-full p-3 rounded mb-5"
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Update Blog
          </button>
        </form>
      </div>
    </>
  );
};

export default EditPost;