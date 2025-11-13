import React from "react";

const TopInfoAndDropdown = ({ pinkStrip }) => {
  return (
    <div className="mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center sm:justify-between">
      <div className="flex flex-wrap items-center">
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Role -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              {pinkStrip?.role_title || ""}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Domain -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              {pinkStrip?.category_title || ""}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Transaction Type -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              {pinkStrip?.transaction_type_title || ""}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              API -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              {pinkStrip?.api_version_title || ""}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-12p py-10p">
        <div className="flex gap-1 lg:gap-2">
          <div className="flex items-center">
            <div className="w-16p h-16p bg-colorRed rounded-[3px]"></div>
            <span className="ml-4p text-sm font-bold text-colorDarkGrey">
              {pinkStrip?.totalRedCount || "0"}
            </span>
          </div>
          <div className="flex items-center">
            <div className="w-16p h-16p bg-bgDarkYellow rounded-[3px]"></div>
            <span className="ml-4p text-sm font-bold text-colorDarkGrey">
              {pinkStrip?.totalOrangeCount || "0"}
            </span>
          </div>
          <div className="flex items-center">
            <div className="w-16p h-16p bg-colorGreen rounded-[3px]"></div>
            <span className="ml-4p text-sm font-bold text-colorDarkGrey">
              {pinkStrip?.totalGreenCount || "0"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopInfoAndDropdown;
