import { useDispatch, useSelector } from "react-redux";
import { login, logout, register } from "../redux/slices/authSlice";
import type { AuthUser } from "../redux/slices/authSlice";
import type { AppDispatch, RootState } from "../redux/store";

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth,
  );

  return {
    user,
    isAuthenticated,
    login: (user: AuthUser) => dispatch(login(user)),
    register: (user: AuthUser) => dispatch(register(user)),
    logout: () => dispatch(logout()),
  };
}
