import {
  createContext,
  useContext,
  useMemo,
  useReducer,
} from "react";

const AuthContext = createContext(null);

const initialState = {
  user: null, // { id, name, email, role: "user" | "admin" }
};

function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN": {
      return { ...state, user: action.payload };
    }
    case "LOGOUT": {
      return { ...state, user: null };
    }
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const value = useMemo(() => {
    const login = ({ email }) => {
      const isAdmin = email.toLowerCase().includes("admin");

      const user = {
        id: isAdmin ? "admin-1" : "user-1",
        name: isAdmin ? "Admin User" : "Demo User",
        email,
        role: isAdmin ? "admin" : "user",
      };

      dispatch({ type: "LOGIN", payload: user });
    };

    const logout = () => dispatch({ type: "LOGOUT" });

    return {
      user: state.user,
      isAuthenticated: !!state.user,
      isAdmin: state.user?.role === "admin",
      login,
      logout,
    };
  }, [state.user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
