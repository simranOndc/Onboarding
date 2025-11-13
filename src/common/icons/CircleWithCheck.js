import React from "react";

const CircleWithCheck = (props) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <circle opacity="0.2" cx="12" cy="12" r="12" fill="#00AEEF" />
      <circle
        opacity="0.4"
        cx="11.9996"
        cy="12.001"
        r="9.47368"
        fill="#00AEEF"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.9996 4.81982C8.16771 4.81982 5.05225 7.93119 5.05225 11.7581C5.05225 15.5849 8.16771 18.6963 11.9996 18.6963C15.8315 18.6963 18.947 15.5849 18.947 11.7581C18.947 7.93119 15.8315 4.81982 11.9996 4.81982Z"
        fill="#00AEEF"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.3593 9.41566C15.5275 9.58369 15.5275 9.86014 15.3593 10.0282L11.2885 14.0935C11.2044 14.1776 11.0932 14.2209 10.9819 14.2209C10.8706 14.2209 10.7594 14.1776 10.6752 14.0935L8.63986 12.0609C8.47161 11.8928 8.47161 11.6164 8.63986 11.4483C8.80812 11.2803 9.08493 11.2803 9.25319 11.4483L10.9819 13.1748L14.746 9.41566C14.9142 9.24491 15.191 9.24491 15.3593 9.41566Z"
        fill="white"
      />
    </svg>
  );
};

export default CircleWithCheck;
