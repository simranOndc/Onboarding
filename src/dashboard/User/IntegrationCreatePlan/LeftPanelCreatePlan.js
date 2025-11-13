import React from "react";
import HelpIcon from "../../../common/icons/HelpIcon";

const LeftPanelCreatePlan = () => {
  return (
    <div className="max-w-full lg:max-w-[342px] lg:pr-[30px] left-sidebar">
      <div className="tabs rounded-[20px] block p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="text-base font-bold text-colorLightBlack mb-1">
          <HelpIcon />
          <span className="ml-10p inline-block">Instructions</span>
        </div>

        <p className="text-sm mb-[10px]">
          {`In this section, you will see all your submitted interests. Here's
            how to manage the integration:`}
        </p>
        <ul className="list-disc pl-20p text-sm">
          <li className="mb-[10px]">
            Create plan: Provide planned start dates and target end dates.
          </li>
          <li className="mb-[10px]">
            Comply: Fulfil respective requirements to complete integration
            journey.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LeftPanelCreatePlan;
