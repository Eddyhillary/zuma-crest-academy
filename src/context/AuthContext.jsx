import { useState } from "react";
import AuthContext from "./authContext";

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("zumaUser");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("zumaUser");
      return null;
    }
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem("zumaToken")
  );

  // LOGIN FUNCTION
  const login = async (identifier, password) => {
    const savedUsers = JSON.parse(
      localStorage.getItem("zumaMockUsers") || "[]"
    );

    const enteredIdentifier = identifier.trim().toLowerCase();

    const foundUser = savedUsers.find((account) => {
      return (
        account.email?.toLowerCase() === enteredIdentifier ||
        account.username?.toLowerCase() === enteredIdentifier
      );
    });

    if (!foundUser || foundUser.password !== password) {
      throw new Error("Incorrect username, email or password.");
    }

    const safeUser = {
      id: foundUser.id,
      fullName: foundUser.fullName,
      username: foundUser.username,
      email: foundUser.email,
      role: foundUser.role,
    };

    // Temporary frontend demonstration token
    const mockToken = `zuma-demo-${foundUser.id}`;

    setUser(safeUser);
    setToken(mockToken);

    localStorage.setItem("zumaUser", JSON.stringify(safeUser));
    localStorage.setItem("zumaToken", mockToken);

    return safeUser;
  };

  // LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("zumaUser");
    localStorage.removeItem("zumaToken");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;