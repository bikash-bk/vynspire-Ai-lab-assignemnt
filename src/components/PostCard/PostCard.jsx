import "./PostCard.css";

import { Link } from "react-router-dom";

function PostCard({ post, onDelete }) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <div className="post-actions">
        <Link
          to={`/edit-post/${post.id}`}
          state={post}
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(post.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;