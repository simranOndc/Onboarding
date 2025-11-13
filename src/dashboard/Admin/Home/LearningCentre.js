import React from "react";

import { Link } from "react-router-dom";
import LearnIcon from "../../../common/icons/LearnIcon";

const LearningCentre = () => {
  return (
    <div className="rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
      <div className="flex items-center text-left w-full text-colorLightBlack mb-1 pb-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
        <LearnIcon className="flex-shrink-0 mr-10p" /> Learning Centre
      </div>

      <div className="mb-4p text-base font-bold text-colorGrey">
        ONDC Academy
      </div>
      <div className="mb-8p paragraph-content text-sm font-normal text-colorDarkGrey">
        <p>
          In the early stages of establishing the network, we identified key
          challenges faced by participants enabling e-commerce through the open
          protocol for the first time.
        </p>
        <p>
          {`That's where the ONDC Academy steps in - A curated learning
            experience with an aim to educate all participants about the
            network, providing guidance and best practices for a successful
            e-commerce journey with fewer setbacks.`}
        </p>
      </div>
      <Link
        to="https://www.ondc.academy"
        target="_blank"
        className="text-sm font-bold text-bgDarkBlue"
      >
        https://www.ondc.academy
      </Link>
    </div>
  );
};

export default LearningCentre;
