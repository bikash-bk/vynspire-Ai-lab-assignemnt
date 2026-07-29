import { useLocation } from "react-router-dom";
import { useState } from "react";

function EditPost() {
  const { state } = useLocation();

  const [title, setTitle] = useState(state?.title || "");

  const [body, setBody] = useState(state?.body || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("All fields are required");
      return;
    }

    alert(
      "Edit functionality will be connected in next optimization phase."
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Blog</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        rows="8"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button>Update</button>
    </form>
  );
}

export default EditPost;