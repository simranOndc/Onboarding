import React from "react";
import { Link } from "react-router-dom";
import CloseIcon from "../../../common/icons/CloseIcon";

const ViewSeminarPopup = ({ seminarPopupData, closeviewSeminarPopup }) => {
  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60"
      onClick={closeviewSeminarPopup}
    >
      <div
        className={`max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full md:max-w-[514px] lg:max-w-[980px]`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              View Webinars Details
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={closeviewSeminarPopup}
            >
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-24p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight rounded-lg">
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Session Topic
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {seminarPopupData?.topic}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Description
                </label>
                <span
                  className="text-colorLightBlack text-sm font-normal leading-[27px]"
                  dangerouslySetInnerHTML={{
                    __html: seminarPopupData?.description,
                  }}
                ></span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Type
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {seminarPopupData?.vertical_type_name}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Mode
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {seminarPopupData?.mode_text}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Date
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {seminarPopupData?.date}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Slot
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {seminarPopupData?.slot}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Meeting Link
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  <Link
                    className=" text-colorDarkBlue"
                    to={seminarPopupData?.meeting_link}
                    target="_blank"
                  >
                    {seminarPopupData?.meeting_link}
                  </Link>
                </span>
              </div>
            </div>
          </div>
          <div className="p-24p flex justify-center"></div>
        </div>
      </div>
    </div>
  );
};

export default ViewSeminarPopup;
