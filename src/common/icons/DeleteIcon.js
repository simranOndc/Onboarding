import React from "react";

const DeleteIcon = (props) => {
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
        d="M6.25 19.5C6.25 20.875 7.375 22 8.75 22H16.25C17.625 22 18.75 20.875 18.75 19.5V7H6.25V19.5ZM8.75 9.5H16.25V19.5H8.75V9.5ZM15 2H10L8.75 3.25H5V5.75H20V3.25H16.25L15 2Z"
        fill={props.color || "#838383"}
      />
    </svg>
  );
};

export default DeleteIcon;
