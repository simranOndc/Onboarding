import moment from "moment";
import React, { useEffect } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";

const ViewPopup = ({ viewPopupData, closeviewPopup }) => {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);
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
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">View</div>
            <div className="cursor-pointer" onClick={closeviewPopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-24p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight rounded-lg">
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Mapping Id
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.mapping_id}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Config ID
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.configuration_id}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Role
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.role}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Domain
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.category}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Transaction Type
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.transaction_type}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  API Version
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.api_version}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Registry Mapping Status
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.status_text}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Updated On
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {viewPopupData?.updated_at === null
                    ? ""
                    : moment(viewPopupData?.updated_at).format("DD/MM/YYYY")}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Updated By
                </label>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                  {viewPopupData?.updated_by}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Created On
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {viewPopupData?.createdAt}
                </span>
              </div>
            </div>

            <h2 style={{ marginTop: 20, marginBottom: 10 }}>Mapped To</h2>
            <div className="border border-colorGreyLight rounded-lg">
              {viewPopupData?.obligations?.map((data) => (
                <>
                  <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                    <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                      {data?.stage_name} Requirement ID
                    </label>
                    <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                      {data?.obligation_id}
                    </span>
                  </div>
                  <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                    <label className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                      {data?.stage_name} Requirement Title
                    </label>
                    <span className="text-colorLightBlack text-sm font-normal leading-[27px]">
                      {data?.title}
                    </span>
                  </div>
                </>
              ))}
            </div>
          </div>
          <div className="p-24p w-2/3 m-auto">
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
