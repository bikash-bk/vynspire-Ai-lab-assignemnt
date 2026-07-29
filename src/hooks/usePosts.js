import { useEffect, useState } from "react";

import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
} from "../services/postService";

function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addNewPost = async (post) => {
    const newPost = await createPost(post);

    setPosts([newPost, ...posts]);
  };

  const editExistingPost = async (id, post) => {
    const updatedPost = await updatePost(id, post);

    const updatedPosts = posts.map((item) =>
      item.id === id ? updatedPost : item
    );

    setPosts(updatedPosts);
  };

  const removePost = async (id) => {
    await deletePost(id);

    const updatedPosts = posts.filter((item) => item.id !== id);

    setPosts(updatedPosts);
  };

  return {
    posts,
    loading,
    addNewPost,
    editExistingPost,
    removePost,
  };
}

export default usePosts;