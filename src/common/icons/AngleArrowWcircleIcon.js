import React from "react";

const AngleArrowWcircleIcon = (props) => {
  return (
    <svg
      width={props?.width || 16}
      height={props?.height || 16}
      className={props.className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.25 8C1.25 11.7279 4.27208 14.75 8 14.75C11.7279 14.75 14.75 11.7279 14.75 8C14.75 4.27208 11.7279 1.25 8 1.25C4.27208 1.25 1.25 4.27208 1.25 8Z"
        stroke={props?.color || "#00AEEF"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.84375 10.5312L6.03125 8L8.84375 5.46875"
        stroke={props?.color || "#00AEEF"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default AngleArrowWcircleIcon;
