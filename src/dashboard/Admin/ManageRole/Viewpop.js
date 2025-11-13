import moment from "moment";
import React from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";

const ViewPopup = ({ viewPopupData, closeviewPopup }) => {
  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60"
      onClick={closeviewPopup}
    >
      <div
        className={`max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full md:max-w-[514px] lg:max-w-[980px]`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p mb-12p">
            <div className="font-bold text-xl text-colorLightBlack">View</div>
            <div className="cursor-pointer" onClick={closeviewPopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-12p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight rounded-lg">
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Role ID
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.role_id}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Role
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.role_name}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Description
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.description}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  SP Type
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.is_service_provider}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Seq. No
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.list_sequence_number}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-x-0 border-t-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Status
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.status_text}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-x-0 border-t-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Updated On
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {moment(viewPopupData?.updated_at).format("DD/MM/YYYY")}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-x-0 border-t-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Updated By
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.updated_by}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Created On
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {moment(viewPopupData?.created_at).format("DD/MM/YYYY")}
                </span>
              </div>
            </div>
          </div>

          <div className="p-24p w-2/3 md:w-1/2 m-auto">
            <SubmitBtn
              type="button"
              name="Close"
              className="button-outline"
              onClickFunc={closeviewPopup}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPopup;
