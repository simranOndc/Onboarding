const RegisterInfoIcon = (props) => {
  return (
    <svg
      width={props?.width || "12"}
      height={props?.height || "14"}
      viewBox="0 0 12 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.00001 7H8.00001M4.00001 9.66667H8.00001M9.33334 13H2.66668C1.9303 13 1.33334 12.403 1.33334 11.6667V2.33333C1.33334 1.59695 1.9303 1 2.66668 1H6.39053C6.56735 1 6.73692 1.07024 6.86194 1.19526L10.4714 4.80474C10.5964 4.92976 10.6667 5.09933 10.6667 5.27614V11.6667C10.6667 12.403 10.0697 13 9.33334 13Z"
        stroke="#00AEEF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default RegisterInfoIcon;
