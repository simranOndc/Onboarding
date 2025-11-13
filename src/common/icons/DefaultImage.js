import React from "react";

const DefaultImage = (props) => {
  return (
    <svg
      width={props?.width || 128}
      height={props?.height || 128}
      className={props.className || ""}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="64" cy="64" r="64" fill="#F0F0F0" />
      <path
        d="M88 43H40V85L67.8769 57.1195C69.0484 55.9478 70.9477 55.9477 72.1195 57.1192L88 73.0312V43ZM34 39.9802C34 38.3343 35.3659 37 36.9754 37H91.0246C92.668 37 94 38.3349 94 39.9802V88.0198C94 89.6656 92.6341 91 91.0246 91H36.9754C35.3322 91 34 89.6653 34 88.0198V39.9802ZM52 61C48.6863 61 46 58.3138 46 55C46 51.6863 48.6863 49 52 49C55.3137 49 58 51.6863 58 55C58 58.3138 55.3137 61 52 61Z"
        fill="#606161"
      />
    </svg>
  );
};

export default DefaultImage;
