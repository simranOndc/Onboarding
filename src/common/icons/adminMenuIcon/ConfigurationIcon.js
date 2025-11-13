import React from "react";

const ConfigurationIcon = (props) => {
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
        d="M19.3421 5.81591H16.6184M12.9868 4.00012V7.6317M12.9868 5.81591H3M6.63158 12.1712H3M10.2632 10.3554V13.987M20.25 12.1712H10.2632M19.3421 18.5264H16.6184M12.9868 16.7106V20.3422M12.9868 18.5264H3"
        stroke="currentColor"
        strokeWidth="1.81579"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ConfigurationIcon;
