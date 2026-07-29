import { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");

  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("All fields are required");
      return;
    }

    alert(
      "Create functionality will be connected in next optimization phase."
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Blog</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        rows="8"
        placeholder="Content"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button>Create</button>
    </form>
  );
}

export default CreatePost;