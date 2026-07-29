import { useEffect, useState } from "react";
import {
  getPosts,
  createPost,
  deletePost,
} from "../services/postService";

function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const storedPosts = localStorage.getItem("posts");

      if (storedPosts) {
        setPosts(JSON.parse(storedPosts));
      } else {
        const data = await getPosts();
        setPosts(data);
        localStorage.setItem("posts", JSON.stringify(data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addNewPost = async (post) => {
    const newPost = await createPost(post);

    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];

    const updatedPosts = [newPost, ...storedPosts];

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    setPosts(updatedPosts);
  };

  const removePost = async (id) => {
    await deletePost(id);

    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];

    const updatedPosts = storedPosts.filter(
      (item) => item.id !== id
    );

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    setPosts(updatedPosts);
  };

  return {
    posts,
    loading,
    addNewPost,
    removePost,
  };
}

export default usePosts;