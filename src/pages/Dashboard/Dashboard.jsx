import "./Dashboard.css";

import usePosts from "../../hooks/usePosts";

import Loader from "../../components/Loader/Loader";
import PostCard from "../../components/PostCard/PostCard";

function Dashboard() {
  const {
    posts,
    loading,
    error,
    removePost,
  } = usePosts();

  if (loading) return <Loader />;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="dashboard">
      <h1>All Blog Posts</h1>

      <div className="post-grid">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onDelete={removePost}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;