import React from "react";

const AnnouchmentGreyIcon = (props) => {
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
        d="M17.2941 13.5882V11.2353H22V13.5882H17.2941ZM18.7059 21.8235L14.9412 19L16.3529 17.1176L20.1176 19.9412L18.7059 21.8235ZM16.3529 7.70588L14.9412 5.82353L18.7059 3L20.1176 4.88235L16.3529 7.70588ZM2 15.9412V8.88235H6.70588L12.5882 3V21.8235L6.70588 15.9412H2ZM10.2353 8.70588L7.70588 11.2353H4.35294V13.5882H7.70588L10.2353 16.1176V8.70588Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default AnnouchmentGreyIcon;
