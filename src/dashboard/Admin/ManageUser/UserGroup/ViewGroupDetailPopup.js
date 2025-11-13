import moment from "moment";
import React from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { getStagingColor } from "../../../../utils/common";

const ViewGroupDetailPopup = ({ setChildToParentValue, selectedData }) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-14p">
            <div className="font-bold text-xl text-colorLightBlack">
              View Details
            </div>
            <div
              className="ml-3 cursor-pointer"
              onClick={() => handleClosePopup()}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-10p pb-4p relative overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight border-b-0 rounded-[4px] overflow-hidden">
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Group Id
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectedData?.groupId}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Group Name
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectedData?.groupName}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Description
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectedData?.description}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Status
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  <span
                    className={`${getStagingColor(selectedData?.status_text)}`}
                  >
                    {selectedData?.status_text}
                  </span>
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Created On
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {moment(selectedData?.created_at).format("DD/MM/YYYY")}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Modified On
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {moment(selectedData?.updated_at).format("DD/MM/YYYY")}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Modified By
                </label>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectedData?.updated_by_name}
                </span>
              </div>
            </div>
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
              <SubmitBtn
                type="button"
                name="Close"
                onClickFunc={() => handleClosePopup()}
                className="button-outline"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewGroupDetailPopup;
