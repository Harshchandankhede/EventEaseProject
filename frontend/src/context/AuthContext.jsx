import { createContext, useContext, useState, useEffect } from "react";
import { register, login, logout, getMe } from "../services/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const login = async (email, password) => {
    try {
      const data = await login(email, password);
      setUser(data.user);
      setToken(data.access_token);
      localStorage.setItem("token", data.access_token);
      return { success: true };
    } catch (error) {
      return { success: false, error: "Login failed" };
    }
  };

  const register = async (name, email, password) => {
    try {
      const data = await register(name, email, password);
      setUser(data.user);
      setToken(data.access_token);
      localStorage.setItem("token", data.access_token);
      return { success: true };
    } catch (error) {
      return { success: false, error: "Registration failed" };
    }
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    await logout();
  };

  useEffect(() => {
    const loadToken = localStorage.getItem("token");
    setToken(loadToken);

    if (loadToken) {
      try {
        const data = await getMe(loadToken);
        setUser(data.user);
      } catch (error) {
        localStorage.removeItem("token");
        setToken(null);
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};