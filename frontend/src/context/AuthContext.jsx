import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {

      try {
        const decoded = jwtDecode(token);

        setUser({
          email: decoded.sub,
          role: decoded.role,
        });

      } catch (error) {
        console.log(error);
        logout();
      }
    }

  }, []);

  const login = (token) => {

    localStorage.setItem("token", token);

    const decoded = jwtDecode(token);

    setUser({
      email: decoded.sub,
      role: decoded.role,
    });
  };

  const logout = () => {

    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;