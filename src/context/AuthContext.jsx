import { createContext, useEffect, useState } from "react";
import { TOKEN_KEY, USER_KEY } from "../utils/constants";
import { loginUser, logoutUser } from "../services/authService";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    const savedUser = JSON.parse(localStorage.getItem(USER_KEY));

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(savedUser);
    }
  }, []);

  const login = (email, password) => {
    const response = loginUser(email, password);

    if (response.success) {
      setToken(response.token);
      setUser(response.user);
    }

    return response;
  };

  const logout = () => {
    logoutUser();

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;