const EditService = (props) => {
  return (
    <svg
      width={props?.width || "14"}
      height={props?.height || "14"}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.33334 2.33334H3.00001C2.26363 2.33334 1.66667 2.93029 1.66667 3.66667V11C1.66667 11.7364 2.26363 12.3333 3.00001 12.3333H10.3333C11.0697 12.3333 11.6667 11.7364 11.6667 11V7.66667M10.7239 1.39052C11.2446 0.869825 12.0888 0.869825 12.6095 1.39052C13.1302 1.91122 13.1302 2.75544 12.6095 3.27614L6.88562 9H5.00001L5 7.11438L10.7239 1.39052Z"
        stroke="#00AEEF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default EditService;
