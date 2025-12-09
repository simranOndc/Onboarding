const ManageUserIcon = (props) => {
  return (
    <svg
      width={props?.width || "12"}
      height={props?.height || "14"}
      viewBox="0 0 12 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.66668 3.66667C8.66668 5.13943 7.47277 6.33333 6.00001 6.33333C4.52725 6.33333 3.33334 5.13943 3.33334 3.66667C3.33334 2.19391 4.52725 1 6.00001 1C7.47277 1 8.66668 2.19391 8.66668 3.66667Z"
        stroke="#00AEEF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.00001 8.33333C3.42268 8.33333 1.33334 10.4227 1.33334 13H10.6667C10.6667 10.4227 8.57734 8.33333 6.00001 8.33333Z"
        stroke="#00AEEF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ManageUserIcon;
