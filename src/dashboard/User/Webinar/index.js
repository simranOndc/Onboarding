import React from "react";
import Breadcrum from "../../../common/breadCrum";

const Webinar = () => {
  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <Breadcrum />
        <div className="flex items-center justify-between gap-1 mb-1">
          <div className="font-bold text-xl leading-30p text-colorLightBlack">
            Upcoming Webinar
          </div>
        </div>
      </div>
    </div>
  );
};

export default Webinar;
