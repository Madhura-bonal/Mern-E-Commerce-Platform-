import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // List of all registered users (persisted in localStorage)
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("shopEaseUsers");
    return savedUsers
      ? JSON.parse(savedUsers)
      : [
          {
            name: "Madhura Bonal",
            email: "madhura@shopease.com",
            password: "Password@123",
          },
        ];
  });

  // Currently logged-in user
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("shopEaseUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem("shopEaseUsers", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("shopEaseUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("shopEaseUser");
    }
  }, [user]);

  // Register a new user
  const registerUser = (name, email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.some((u) => u.email === normalizedEmail);
    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser = { name: name.trim(), email: normalizedEmail, password };
    setUsers((prev) => [...prev, newUser]);
    setUser({ name: newUser.name, email: newUser.email });
    return { success: true };
  };

  // Login an existing user
  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matchedUser = users.find(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        message: "Invalid email or password. Please create an account if you are new.",
      };
    }

    setUser({ name: matchedUser.name, email: matchedUser.email });
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, users, registerUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
