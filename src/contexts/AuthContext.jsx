import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  async function login(email, password) {
    try {
      const response = await fetch("/api/users/logon", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.email || !data.csrfToken) {
        throw new Error(data.message || "Unable to log in.");
      }
      setEmail(data.email);
      setToken(data.csrfToken);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async function logout() {
    let result = { success: true };

    if (token) {
      try {
        const response = await fetch("/api/users/logoff", {
          method: "POST",
          credentials: "include",
          headers: {
            "X-CSRF-TOKEN": token,
          },
        });

        if (!response.ok) {
          throw new Error("Unable to log out from the server.");
        }
      } catch (error) {
        result = {
          success: false,
          error: error.message,
        };
      }
    }

    setEmail("");
    setToken("");

    return result;
  }

  const value = {
    email,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
