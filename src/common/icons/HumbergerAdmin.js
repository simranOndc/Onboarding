import React from "react";

const HumbergerAdmin = (props) => {
  return (
    <svg
      width={props?.width || 20}
      height={props?.height || 16}
      className={props.className}
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 0H20V2H0V0ZM0 7H13.3333V9H0V7ZM0 14H20V16H0V14Z"
        fill={props?.color || "#838383"}
      />
    </svg>
  );
};

export default HumbergerAdmin;
