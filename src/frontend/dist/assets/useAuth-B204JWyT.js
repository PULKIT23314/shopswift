import { u as useDispatch, a as useSelector, v as logout, w as register, x as login } from "./index-BXrF1KbA.js";
function useAuth() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );
  return {
    user,
    isAuthenticated,
    login: (user2) => dispatch(login(user2)),
    register: (user2) => dispatch(register(user2)),
    logout: () => dispatch(logout())
  };
}
export {
  useAuth as u
};
