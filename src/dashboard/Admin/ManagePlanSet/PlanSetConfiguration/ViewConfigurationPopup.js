/* eslint-disable no-unused-vars */
import moment from "moment";
import React from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { getStagingColor } from "../../../../utils/common";

const ViewConfigurationPopup = ({
  setChildToParentValue,
  selectedData,
  planSetView = false,
}) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };
  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between items-center pt-24p pb-10p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">View</div>

            <div className="flex items-start">
              {planSetView ? (
                <div className={getStagingColor(selectedData?.statusText)}>
                  {selectedData?.statusText}
                </div>
              ) : null}

              <div
                className="ml-1 md:ml-3 cursor-pointer"
                onClick={handleClosePopup}
              >
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          {planSetView ? (
            <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
              <div className="overflow-hidden border border-colorGreyLight rounded-[8px]">
                <div className="flex items-center text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Plan-Set Id
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData.config_planset_id}
                  </div>
                </div>
                <div className="flex items-center text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Created By
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData.createdName}
                  </div>
                </div>

                <div className="flex items-center text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Updated By
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData.updatedName}
                  </div>
                </div>

                <div className="flex items-center text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Created On
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData.created_at
                      ? moment(selectedData.created_at).format("DD/MM/YYYY")
                      : ""}
                  </div>
                </div>
                <div className="flex items-center text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Updated On
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData.updated_at
                      ? moment(selectedData.updated_at).format("DD/MM/YYYY")
                      : ""}
                  </div>
                </div>
                <div className="flex items-center text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Published On
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData.published_at
                      ? moment(selectedData.published_at).format("DD/MM/YYYY")
                      : ""}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
              <div className="overflow-hidden border border-colorGreyLight rounded-[8px]">
                <div className="flex text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    {selectedData?.config_obligation_id
                      ? "Requirement Title"
                      : "Plan Item Title"}
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData?.title || "--"}
                  </div>
                </div>
                <div className="flex text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Remarks
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData?.remarks || "--"}
                  </div>
                </div>

                <div className="flex text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Vertical Type
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData?.vertical_type_text || "--"}
                  </div>
                </div>

                <div className="flex text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Stage
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData?.stage_text || "--"}
                  </div>
                </div>
                <div className="flex text-sm border-b border-colorGreyLight">
                  <div className="py-6p px-10p w-1/3 text-colorDarkGrey">
                    Status
                  </div>
                  <div className="py-6p px-10p w-2/3 text-colorLightBlack">
                    {selectedData?.status_text || "--"}
                  </div>
                </div>
              </div>
            </div>
          )}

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

export default ViewConfigurationPopup;
