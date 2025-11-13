import React from "react";

const HumbergerIcon = (props) => {
  return (
    <svg
      width={props?.width || 24}
      height={props?.height || 24}
      className={props?.className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 18.3333V16.1111H22V18.3333H2ZM2 12.7778V10.5556H22V12.7778H2ZM2 7.22222V5H22V7.22222H2Z"
        fill={props?.color || "#838383"}
      />
    </svg>
  );
};

export default HumbergerIcon;
