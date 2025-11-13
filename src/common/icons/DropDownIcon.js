import React from "react";

const DropDownIcon = (props) => {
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
        d="M7.2207 9.79688L11.3307 13.9069C11.5181 14.0931 11.7715 14.1977 12.0357 14.1977C12.2999 14.1977 12.5533 14.0931 12.7407 13.9069L16.7407 9.90687"
        stroke={props.color || "#606161"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="bevel"
      />
    </svg>
  );
};

export default DropDownIcon;
