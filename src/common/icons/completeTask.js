import React from "react";

const CompleteTask = ({
  width = 20,
  height = 16,
  fill = "#838383",
  className = "",
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 20 16"
    fill="none"
    className={className}
    {...props}
  >
    <path
      d="M3.55 16L0 12.45L1.4 11.05L3.525 13.175L7.775 8.92499L9.175 10.35L3.55 16ZM3.55 7.99999L0 4.44999L1.4 3.04999L3.525 5.17499L7.775 0.924988L9.175 2.34999L3.55 7.99999ZM11 14V12H20V14H11ZM11 5.99999V3.99999H20V5.99999H11Z"
      fill={fill}
    />
  </svg>
);

export default CompleteTask;
