import { TOKEN_KEY, USER_KEY } from "../utils/constants";

export const registerUser = (user) => {
  localStorage.setItem("registeredUser", JSON.stringify(user));
};

export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem("registeredUser"));

  if (!user) {
    return {
      success: false,
      message: "User not found",
    };
  }

  if (user.email === email && user.password === password) {
    const token = "jwt-demo-token-123456";

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    return {
      success: true,
      token,
      user,
    };
  }

  return {
    success: false,
    message: "Invalid email or password",
  };
};

export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};