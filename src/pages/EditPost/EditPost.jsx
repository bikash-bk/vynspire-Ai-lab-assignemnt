import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EditPost.css";

function EditPost() {
  const navigate = useNavigate();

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Title is required");
      return;
    }

    if (!formData.body.trim()) {
      alert("Body is required");
      return;
    }

    alert("Edit function is done later .");

    navigate("/");
  };

  return (
    <div className="edit-post">
      <h1>Edit Blog</h1>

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
          Update Post
        </button>
      </form>
    </div>
  );
}

export default EditPost;