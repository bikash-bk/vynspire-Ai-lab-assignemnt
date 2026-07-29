import { useEffect, useState } from "react";
import { getPosts } from "../services/postService";

const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const data = await getPosts();

      setPosts(data);
    } catch (err) {
      setError("Failed to fetch posts.");
    } finally {
      setLoading(false);
    }
  };

  return {
    posts,
    loading,
    error,
    setPosts,
    fetchPosts,
  };
};

export default usePosts;