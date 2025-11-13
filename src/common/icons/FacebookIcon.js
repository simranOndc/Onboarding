import React from "react";

const FacebookIcon = (props) => {
  return (
    <svg
      width={props?.width || 24}
      height={props?.height || 24}
      className={props.className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 0.5C5.92486 0.5 1 5.45497 1 11.5672C1 17.0912 5.02253 21.6697 10.2813 22.5V14.7663H7.48827V11.5672H10.2813V9.12899C10.2813 6.35526 11.9235 4.82314 14.4361 4.82314C15.6396 4.82314 16.8984 5.03929 16.8984 5.03929V7.76287H15.5113C14.1449 7.76287 13.7188 8.61598 13.7188 9.49124V11.5672H16.7695L16.2819 14.7663H13.7188V22.5C18.9774 21.6697 23 17.0912 23 11.5672C23 5.45497 18.0751 0.5 12 0.5Z"
        fill={props?.color || "#838383"}
      />
    </svg>
  );
};

export default FacebookIcon;
