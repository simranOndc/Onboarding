import React from "react";

const FolderIcon = (props) => {
  return (
    <svg
      width={props?.width || "14"}
      height={props?.height || "12"}
      viewBox="0 0 14 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.33333 10.6668C1.59695 10.6668 1 10.0699 1 9.3335V2.66683C1 1.93045 1.59695 1.3335 2.33333 1.3335H5L6.33333 2.66683H9C9.73638 2.66683 10.3333 3.26378 10.3333 4.00016V4.66683M2.33333 10.6668H11.6667C12.403 10.6668 13 10.0699 13 9.3335V6.00016C13 5.26378 12.403 4.66683 11.6667 4.66683H5C4.26362 4.66683 3.66667 5.26378 3.66667 6.00016V9.3335C3.66667 10.0699 3.06971 10.6668 2.33333 10.6668Z"
        stroke={props?.color || "#000"}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default FolderIcon;
