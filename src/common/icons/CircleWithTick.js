import React from "react";

const CircleWithTick = (props) => {
  return (
    <svg
      width={props?.width || 30}
      height={props?.height || 30}
      className={props.className}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="30" height="30" rx="15" fill={props?.color || "#00AEEF"} />
      <path
        d="M12.5158 18.1018L9.04076 14.6268L7.85742 15.8018L12.5158 20.4602L22.5158 10.4602L21.3408 9.28516L12.5158 18.1018Z"
        fill="white"
      />
    </svg>
  );
};

export default CircleWithTick;
