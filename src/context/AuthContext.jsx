import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, name) => {
    const displayName = name?.trim() ? name : email.split('@')[0];
    const initials = displayName.slice(0, 2).toUpperCase();
    setUser({
      name: displayName,
      email,
      avatar: initials,
      balance: 500,
      winnings: 150,
      bonus: 25,
      gamesPlayed: 42,
      winRate: 68,
    });
  };

  const logout = () => setUser(null);

  const updateBalance = (amount) => {
    setUser((prev) => (prev ? { ...prev, balance: prev.balance + amount } : prev));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateBalance }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
