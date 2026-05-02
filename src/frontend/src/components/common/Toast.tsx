import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideToast } from "../../redux/slices/uiSlice";
import type { AppDispatch, RootState } from "../../redux/store";

export default function Toast() {
  const dispatch = useDispatch<AppDispatch>();
  const { message, type, show } = useSelector(
    (state: RootState) => state.ui.showToast,
  );

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => dispatch(hideToast()), 4000);
    return () => clearTimeout(timer);
  }, [show, dispatch]);

  if (!show) return null;

  const colors = {
    success: "bg-green-600 text-white",
    error: "bg-destructive text-destructive-foreground",
    info: "bg-primary text-primary-foreground",
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-lg shadow-elevated font-medium animate-in slide-in-from-bottom-4 ${
        colors[type]
      }`}
      data-ocid="toast"
    >
      {message}
    </div>
  );
}
