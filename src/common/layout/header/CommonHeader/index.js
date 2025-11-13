import React from "react";

const CommonHeader = () => {
  // Return the common header component
  return (
    <>
      <div className="bg-white fixed w-full shadow-grey md:z-0 z-[9999]">
        <div className="header-container admin-header flex justify-between items-center gap-[8px] pt-[10px] pb-[10px] flex-wrap">
          <div className="ondc-header__logo w-[106px]">
            <img src="/img/ondc-logo-blue.svg" alt="logo" />
          </div>
        </div>
      </div>
      <div className="admin-h ondc-header-height"></div>
    </>
  );
};

export default CommonHeader;
