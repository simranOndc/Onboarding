import React from "react";

import { getStagingColor } from "../../../../../utils/common";

const InfoStrip = (props) => {
  return (
    <div className="mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center lg:justify-between">
      <div className="flex flex-wrap">
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Entity Name -
            </span>
            <span className="block">
              {props?.selectedRow?.["organisations.organisation_name"]}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Role -
            </span>
            <span className="block">
              {props?.selectedRow?.["roles.role_name"]}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Domain -
            </span>
            <span className="block">
              {props?.selectedRow?.["categories.name"]}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Transaction Type -
            </span>
            <span className="block">
              {props?.selectedRow?.["transaction_types.name"]}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              API -
            </span>
            <span className="block">
              {props?.selectedRow?.["api_versions.version"]}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Expected Live Date -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis">
              {props?.selectedRow?.["expectedDate"]}
            </span>
          </div>
        </div>
      </div>
      <div className="mx-12p py-10p">
        <div
          className={`${getStagingColor(
            props?.npListingStatus
              ? props?.npListingStatus
              : props?.selectedRow?.statusText
          )}`}
        >
          {props?.npListingStatus
            ? props?.npListingStatus
            : props?.selectedRow?.statusText}
        </div>
      </div>
    </div>
  );
};

export default InfoStrip;
