import React from "react";
import { useNavigate } from "react-router-dom";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import { termsCondition } from "./constant";

const TermsAndCondition = () => {
  const navigate = useNavigate();

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="text-xl font-bold mb-12p text-colorLightBlack">
          <span
            onClick={() => navigate(-1)}
            className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
          >
            <BackArrowIcon />
          </span>
          {termsCondition.title}
        </div>
        <div className="rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite paragraph-content text-sm">
          {termsCondition?.data.map((item) => {
            return (
              <>
                <div dangerouslySetInnerHTML={{ __html: item.title }} />
                <div dangerouslySetInnerHTML={{ __html: item.content }} />
              </>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TermsAndCondition;
