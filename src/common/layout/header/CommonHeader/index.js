import { Link } from "react-router-dom";

const CommonHeader = ({ genetLink = false, redirection = false }) => {
  // Return the common header component
  return (
    <>
      <div className="bg-white fixed w-full shadow-grey md:z-0 !z-[9999]">
        <div
          className={`${
            genetLink && "!pl-[32px] !ml-[0]"
          } header-container admin-header flex justify-between items-center gap-[8px] pt-[10px] pb-[10px] flex-wrap`}
        >
          <Link to={redirection ? "/login" : "#"}>
            <div className="ondc-header-logo-v2 w-[106px]">
              <img src="/img/ondc-logo-blue.svg" alt="logo" />
            </div>
          </Link>
        </div>
      </div>
      <div className="admin-h ondc-header-height"></div>
    </>
  );
};

export default CommonHeader;
