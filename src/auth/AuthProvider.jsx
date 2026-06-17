import { useMemo, useState } from "react";
import { AuthContext } from "./authContext.js";
import { authService } from "./authService.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());

  const value = useMemo(
    () => ({
      user,
      login(credentials) {
        const loggedUser = authService.login(credentials);
        setUser(loggedUser);
        return loggedUser;
      },
      register(payload) {
        const createdUser = authService.register(payload);
        setUser(createdUser);
        return createdUser;
      },
      logout() {
        authService.logout();
        setUser(null);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
