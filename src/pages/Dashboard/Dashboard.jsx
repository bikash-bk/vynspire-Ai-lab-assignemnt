import { Link } from "react-router-dom";
import "./Dashboard.css";

import Loader from "../../components/Loader/Loader";
import PostCard from "../../components/PostCard/PostCard";
import usePosts from "../../hooks/usePosts";

function Dashboard() {
  const { posts, loading, removePost } = usePosts();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Blog Dashboard</h1>

        <Link to="/create-post">
          Create New Post
        </Link>
      </div>

      <div className="post-list">
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={removePost}
            />
          ))
        ) : (
          <h2>No Posts Found</h2>
        )}
      </div>
    </div>
  );
}

export default Dashboard;