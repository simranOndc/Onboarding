import moment from "moment";
import React from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { getStagingColor } from "../../../../utils/common";

const ViewPlanItemPopup = ({ setChildToParentValue, selectedPlanItem }) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between items-center pt-24p pb-10p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              View Plan Item
            </div>
            <div className="flex items-start">
              <div
                className={getStagingColor(
                  selectedPlanItem?.status === 1 ? "Active" : "Inactive"
                )}
              >
                {selectedPlanItem?.status_text}
              </div>
              <div
                className="ml-1 md:ml-3 cursor-pointer"
                onClick={handleClosePopup}
              >
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight rounded-lg">
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Plan Item ID
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.planitem_id}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Plan Item Title
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.title}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Description
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.description}
                </div>
              </div>

              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Plan Item Type
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.module}
                </div>
              </div>

              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Vertical Type
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.vertical_type_text}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Stage
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.stage_text}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Sequence Number
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.list_sequence_number}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Req. Count
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.req_count}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Status
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.status_text}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Updated On
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.updated_at
                    ? moment(selectedPlanItem?.updated_at).format("DD/MM/YYYY")
                    : "-"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Updated By
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.updated_by_name}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Created On
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedPlanItem?.created_at || "-"}
                </div>
              </div>
            </div>
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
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
  );
};

export default ViewPlanItemPopup;
