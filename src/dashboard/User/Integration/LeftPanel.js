import React from "react";
import HelpIcon from "../../../common/icons/HelpIcon";

const LeftPanel = () => {
  return (
    <div className="max-w-full lg:w-[342px] md:flex lg:block md:gap-1">
      <div className="tabs rounded-[20px] block p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="text-base font-bold text-colorLightBlack mb-1">
          <HelpIcon /> <span className="ml-10p inline-block">Instructions</span>
        </div>
        <ul className="text-sm list-disc pl-20p">
          <li>
            This page will enable the Network Players to submit their interest
            for joining Open Network for Digital Commerce (ONDC) or view the
            submitted interests along with their statuses
          </li>
          <li>
            As a prerequisite for interest submission, the Network Players are
            required to complete the profile section along with the
            Role-Specific information pertaining to the role for which the
            interest is to be submitted.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LeftPanel;
