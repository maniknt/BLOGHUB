import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const CreatePost = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/posts", formData);

      if (res.data.success) {
        alert("✅ Blog Created Successfully");
        navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-8"
        >
          <h1 className="text-3xl font-bold mb-6">
            Create Blog
          </h1>

          <input
            type="text"
            name="title"
            placeholder="Enter Blog Title"
            value={formData.title}
            onChange={handleChange}
            className="border w-full p-3 rounded mb-5"
          />

          <textarea
            rows="8"
            name="content"
            placeholder="Write your blog..."
            value={formData.content}
            onChange={handleChange}
            className="border w-full p-3 rounded mb-5"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Publish Blog
          </button>
        </form>
      </div>
    </>
  );
};

export default CreatePost;