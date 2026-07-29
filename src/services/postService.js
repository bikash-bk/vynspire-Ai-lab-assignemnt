import api from "./api";

export const getPosts = async () => {
  const response = await api.get("/posts");
  return response.data;
};

export const createPost = async (post) => {
  const response = await api.post("/posts", {
    title: post.title,
    body: post.body,
    userId: 1,
  });

  return response.data;
};

export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`);
  return response.data;
};