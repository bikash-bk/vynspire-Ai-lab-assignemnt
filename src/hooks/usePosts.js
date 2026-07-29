import { useEffect, useState } from "react";

import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
} from "../services/postService";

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
    } catch {
      setError("Failed to fetch posts.");
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (post) => {
    const newPost = await createPost(post);

    setPosts((prev) => [newPost, ...prev]);
  };

  const editPost = async (id, post) => {
    const updated = await updatePost(id, post);

    setPosts((prev) =>
      prev.map((item) => (item.id === id ? updated : item))
    );
  };

  const removePost = async (id) => {
    await deletePost(id);

    setPosts((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    posts,
    loading,
    error,
    addPost,
    editPost,
    removePost,
  };
};

export default usePosts;