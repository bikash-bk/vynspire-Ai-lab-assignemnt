import api from "./api";

export const getPosts = async () => {
  const response = await api.get("/posts");
  return response.data;
};

export const createPost = async (post) => {
  const response = await api.post("/posts", post);
  return response.data;
};

export const updatePost = async (id, post) => {
  const response = await api.put(`/posts/${id}`, post);
  return response.data;
};

export const deletePost = async (id) => {
  await api.delete(`/posts/${id}`);
};