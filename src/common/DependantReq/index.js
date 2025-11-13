import React from "react";

const DependantReq = ({ data }) => {
  return (
    <div className=" bg-colorRed/[.06] px-1 py-12p rounded-[4px]">
      <div className="text-sm font-bold text-colorGrey mb-4p">
        Dependant Requirement
      </div>
      {data?.map((item, key) => {
        return (
          <div key={key} className="py-1p flex text-sm font-normal text-colorDarkGrey">
            <span className="font-bold mr-[4px] shrink-0">
              {item?.vertical_type_text} :
            </span>
            {item?.title?.split(":")?.map((xTitle, i) => (
              <span key={i}>{xTitle}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default DependantReq;
