import React from "react";

const FillAngleArrowWcircleIcon = (props) => {
  return (
    <svg
      width={props?.width || 24}
      height={props?.height || 24}
      className={props.className || ""}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3Z"
        fill={props?.color || "#00AEEF"}
        stroke={props?.color || "#00AEEF"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.625 13.125L12 9.375L15.375 13.125"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default FillAngleArrowWcircleIcon;
