import React from "react";

const ArrowRightAngle = (props) => {
  return (
    <svg
      width={props?.width || 16}
      height={props?.height || 16}
      className={props.className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.57023 5.00262L8.71273 8.14512L5.57023 11.2876C5.25436 11.6035 5.25436 12.1137 5.57023 12.4296C5.8861 12.7455 6.39635 12.7455 6.71222 12.4296L10.4298 8.71206C10.7456 8.39619 10.7456 7.88594 10.4298 7.57007L6.71222 3.85253C6.39635 3.53666 5.8861 3.53666 5.57023 3.85253C5.26246 4.1684 5.25436 4.68675 5.57023 5.00262Z"
        fill={props?.color || "#00AEEF"}
      />
    </svg>
  );
};

export default ArrowRightAngle;
