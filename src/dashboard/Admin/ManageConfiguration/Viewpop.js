import moment from "moment";
import React, { useEffect } from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";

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
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Configuration ID
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.configuration_id}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Role
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.role_name}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Domain
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.category_name}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Transaction Type
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.transaction_type_name}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  API Version
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.api_version_name}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Plan-Set
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  <div>
                    Integration: {viewPopupData?.plan_set?.Integration || "-"}
                  </div>
                  <div>
                    Compliance: {viewPopupData?.plan_set?.Compliance || "-"}
                  </div>
                  <div>
                    Operational: {viewPopupData?.plan_set?.Operational || "-"}
                  </div>
                  <div>
                    Assessment ID: {viewPopupData?.plan_set?.Capability || "-"}
                  </div>
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Mapping
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  <div>
                    Registry: {viewPopupData?.mapping_Data?.Registry || "-"}
                  </div>
                  <div>
                    Sp:{" "}
                    {viewPopupData?.mapping_Data?.SP?.length
                      ? viewPopupData?.mapping_Data?.SP.join(",")
                      : "-"}
                  </div>
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Description
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.description === null
                    ? ""
                    : viewPopupData?.description}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Sequence Number
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.list_sequence_number}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Status
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.status_text}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Updated On
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.updated_at === null
                    ? ""
                    : moment(viewPopupData?.updated_at).format("DD/MM/YYYY")}
                </span>
              </div>
              {viewPopupData?.updated_by !== null && (
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                    Updated By
                  </span>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {viewPopupData?.updated_by_name}
                  </span>
                </div>
              )}
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Created On
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {viewPopupData?.created_at === null
                    ? ""
                    : moment(viewPopupData?.created_at).format("DD/MM/YYYY")}
                </span>
              </div>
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
