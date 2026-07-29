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
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const storedPosts = localStorage.getItem("posts");

    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
      setLoading(false);
      return;
    }

    try {
      const data = await getPosts();

      setPosts(data);

      localStorage.setItem("posts", JSON.stringify(data));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addNewPost = async (post) => {
    const newPost = await createPost(post);

    const updatedPosts = [newPost, ...posts];

    setPosts(updatedPosts);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  const editExistingPost = async (id, post) => {
    const updatedPost = await updatePost(id, post);

    const updatedPosts = posts.map((item) =>
      item.id === id ? updatedPost : item
    );

    setPosts(updatedPosts);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  const removePost = async (id) => {
    await deletePost(id);

    const updatedPosts = posts.filter((item) => item.id !== id);

    setPosts(updatedPosts);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));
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