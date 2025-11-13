import React from "react";

const InfoStrip = ({ selectedRow }) => {
  return (
    <div className="mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center lg:justify-between">
      <div className="flex flex-wrap">
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="block">
              {selectedRow?.["organisation_name"]}
              {` (ID : ${selectedRow?.["organisation_id"]})`}
            </span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Role -
            </span>
            <span className="block">{selectedRow?.["role_name"]}</span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Domain -
            </span>
            <span className="block">{selectedRow?.["domain"]}</span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Transaction Type -
            </span>
            <span className="block">{selectedRow?.["transaction_type"]}</span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              API -
            </span>
            <span className="block">{selectedRow?.["api_version"]}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoStrip;
