import { useState } from "react";
import { useNavigate } from "react-router-dom";
import usePosts from "../../hooks/usePosts";
import "./CreatePost.css";

function CreatePost() {
  const navigate = useNavigate();

  const { addNewPost } = usePosts();

  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.title.trim() === "") {
      alert("Title is required");
      return;
    }

    if (formData.body.trim() === "") {
      alert("Body is required");
      return;
    }

    await addNewPost(formData);

    alert("Post Created Successfully");

    navigate("/");
  };

  return (
    <div className="create-post">
      <h1>Create Blog</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          value={formData.title}
          onChange={handleChange}
        />

        <textarea
          name="body"
          rows="8"
          placeholder="Enter Blog Content"
          value={formData.body}
          onChange={handleChange}
        />

        <button type="submit">
          Create Post
        </button>

      </form>
    </div>
  );
}

export default CreatePost;