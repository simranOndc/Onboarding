import React from "react";

const LearnIcon = (props) => {
  return (
    <svg
      width={props?.width || 24}
      height={props?.height || 24}
      className={props.className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_5919_33268)">
        <path
          d="M12.2222 22L4.44444 17.7778V11.1111L0 8.66667L12.2222 2L24.4444 8.66667V17.5556H22.2222V9.88889L20 11.1111V17.7778L12.2222 22ZM12.2222 12.7778L19.8333 8.66667L12.2222 4.55556L4.61111 8.66667L12.2222 12.7778ZM12.2222 19.4722L17.7778 16.4722V12.2778L12.2222 15.3333L6.66667 12.2778V16.4722L12.2222 19.4722Z"
          fill={props?.color || "#838383"}
        />
      </g>
      <defs>
        <clipPath id="clip0_5919_33268">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default LearnIcon;
