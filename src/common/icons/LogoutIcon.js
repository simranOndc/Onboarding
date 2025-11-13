import React from "react";

const LogoutIcon = (props) => {
  return (
    <svg
      width={props?.width || 24}
      height={props?.height || 24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className || ""}
    >
      <path
        d="M11.999 5V12.125"
        stroke={props.color || "#E12E2E"}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5002 5.584C17.9907 6.5541 19.1279 7.9799 19.7422 9.64888C20.3565 11.3179 20.415 13.1407 19.9091 14.8456C19.4031 16.5506 18.3598 18.0464 16.9345 19.1101C15.5093 20.1739 13.7784 20.7486 12 20.7485C10.2215 20.7485 8.4907 20.1738 7.06545 19.1101C5.64021 18.0464 4.59685 16.5506 4.0909 14.8456C3.58495 13.1406 3.64349 11.3178 4.2578 9.64885C4.8721 7.97987 6.00929 6.55408 7.49985 5.58398"
        stroke={props.color || "#E12E2E"}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default LogoutIcon;
