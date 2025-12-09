import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setIsFormDirtyAction } from "../redux/misc";
import { ToastMessages } from "./ToastMessages";
import { useBlocker } from "react-router-dom";

export function useReloadWarning() {
  const dispatch = useDispatch();
  const isFormDirty = useSelector((state) => state.misc.isFormDirty);

  // Block navigation if form is dirty
  const blocker = useBlocker(isFormDirty);

  useEffect(() => {
    if (blocker.state === "blocked" && isFormDirty) {
      ToastMessages(
        "You have unsaved changes. Are you sure you want to leave without saving?",
        false,
        "Confirmation",
        "Stay on Page",
        "Leave Without Saving"
      ).then((value) => {
        if (value && value !== "closeModal") {
          dispatch(setIsFormDirtyAction(false));
          blocker.proceed();
        } else {
          blocker.reset();
        }
      });
    }
  }, [blocker, isFormDirty, dispatch]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isFormDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isFormDirty]);

  // Return the global state and a dispatcher for convenience
  return [isFormDirty, (val) => dispatch(setIsFormDirtyAction(val))];
}
