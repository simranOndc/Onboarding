import moment from "moment/moment";
import React, { useState } from "react";
import { isEmpty } from "../../utils/common";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const Remarks = ({ data, maxChar }) => {
  // State variables for managing form data and error handling
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const isRem = data.filter((item) => item.remark !== "")[0];

  // Function to handle popup for remarks
  const handleRemarkPopup = () => {
    setShowMore(true);
    document.body.classList.add("overflow-hidden");
  };

  // Function to handle closing of popup
  const handleClosePopup = () => {
    setShowMore(false);
    document.body.classList.remove("overflow-hidden");
  };

  // Function to toggle content
  const toggleContent = () => {
    setIsExpanded(!isExpanded);
  };

  // Function to check for errors in form fields
  const displayText = isExpanded
    ? isRem?.remark
    : isRem?.remark.slice(0, maxChar);
  if (data == null || !data.length) {
    return false;
  }

  return (
    <>
      <div
        className={`bg-bgDarkBlue/[.06] py-12p px-1 rounded-[8px] mt-1 ${
          isEmpty(isRem?.remark) ? "hidden" : ""
        }`}
      >
        <div className={`text-sm font-bold text-colorGrey leading-20p `}>
          Remark
        </div>
        <div className="text-sm font-normal text-colorDarkGrey relative pr-6">
          {displayText}
          {isRem?.remark?.length > maxChar && (
            <span
              className="absolute right-1 top-0 text-colorDarkBlue font-bold cursor-pointer"
              onClick={toggleContent}
            >
              {isExpanded ? "View Less" : "View More"}
            </span>
          )}
        </div>
      </div>

      {data.length > 1 && (
        <div
          onClick={handleRemarkPopup}
          className="mt-12p text-colorDarkBlue text-sm font-bold cursor-pointer"
        >
          View Remarks History
        </div>
      )}
      {showMore && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
            <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
              <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
                <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
                  <div className="font-bold text-xl text-colorLightBlack">
                    View Remarks History
                  </div>
                  <div
                    className="ml-3 cursor-pointer"
                    onClick={handleClosePopup}
                  >
                    <CloseIcon />
                  </div>
                </div>
                {/* for scroll add this class: overflow-y-auto flex-auto */}
                <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
                  {data.map((item, i) => {
                    return (
                      <div
                        key={i}
                        className="p-10p bg-colorGreyLight/[.4] py-12p px-1 rounded-[8px] my-6p"
                      >
                        <div className="flex justify-between gap-1 mb-4p text-sm text-colorLightBlack">
                          <div className="font-bold">{item?.created_by}</div>
                          <div className="font-normal">
                            {moment(item.created_at).format("DD/MM/YYYY")}{" "}
                            {moment(item.created_at).format("HH:mm")}
                          </div>
                        </div>
                        <div className="text-sm font-normal text-colorDarkGrey">
                          {item.remark}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-24p pt-20p">
                  <div className="w-full max-w-[50%] mx-auto">
                    <SubmitBtn
                      type="button"
                      name="Close"
                      className="button-outline"
                      onClickFunc={handleClosePopup}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Remarks;
