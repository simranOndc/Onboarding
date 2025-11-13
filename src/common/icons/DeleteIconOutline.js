import React from "react";

const DeleteIconOutline = (props) => {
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
        d="M8.75 9.3H8.55V9.5V19.5V19.7H8.75H16.25H16.45V19.5V9.5V9.3H16.25H8.75ZM16.25 3.45H19.8V5.55H5.2V3.45H8.75H8.83284L8.89142 3.39142L10.0828 2.2H14.9172L16.1086 3.39142L16.1672 3.45H16.25ZM8.75 21.8C7.48546 21.8 6.45 20.7645 6.45 19.5V7.2H18.55V19.5C18.55 20.7645 17.5145 21.8 16.25 21.8H8.75Z"
        fill={props.color || "#838383"}
        stroke="white"
        strokeWidth="0.4"
      />
    </svg>
  );
};

export default DeleteIconOutline;
