import React, { useEffect, useState } from "react";
import AngleArrowWcircleIcon from "../icons/AngleArrowWcircleIcon";

/**
 * ToggleSidebar Component
 * This component handles the toggling of the sidebar visibility.
 * It manages a state to track the visibility of the sidebar and
 * updates the body class accordingly to show or hide the sidebar.
 */

const ToggleSidebar = () => {
  const [leftSidbar, setLeftSidbar] = useState(false);

  /**
   * Handle Sidebar Toggle
   * This function toggles the sidebar visibility state.
   */

  const handleLeftSidebar = () => {
    setLeftSidbar(!leftSidbar);
  };

  useEffect(() => {
    // Add or remove classes from body based on sidebar visibility state
    if (leftSidbar) {
      document.body.classList.add("sidebar");
      document.body.classList.remove("hide-sidebar");
    } else {
      document.body.classList.remove("sidebar");
      document.body.classList.add("hide-sidebar");
    }

    // Cleanup function to reset body classes when component is unmounted
    return () => {
      document.body.classList.add("sidebar");
      document.body.classList.remove("hide-sidebar");
    };
  }, [leftSidbar]);

  return (
    <div
      onClick={handleLeftSidebar}
      className="h-[40px] fixed hidden lg:block bg-bgDarkBlue/[.06] text-colorDarkBlue left-[-72px] rotate-90 px-[12px] py-[8px] rounded-t-[8px] top-[50%] translate-y-[-50%] cursor-pointer min-w-[180px] text-center text-base font-bold z-[12]"
    >
      {leftSidbar ? (
        <>
          {/* Hide Menu */}
          Hide Instructions
          <AngleArrowWcircleIcon className="rotate-[-90deg] ml-[3px]" />
        </>
      ) : (
        <>
          {/* Show Menu */}
          Show Instructions
          <AngleArrowWcircleIcon className="rotate-[90deg] ml-[3px]" />
        </>
      )}
    </div>
  );
};

export default ToggleSidebar;
