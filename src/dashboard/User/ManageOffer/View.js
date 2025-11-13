import React from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import SubmitBtn from "../../../common/submitBtn/index";

const View = ({
  setShowViewPopUp,
  selectedUser,
  setIsViewResourceLink,
  setViewResourceLinkData,
}) => {
  // Handling pop close and open
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowViewPopUp(false);
  };

  // Handling resource list and data
  const handleViewLink = (list) => {
    setViewResourceLinkData(list);
    setShowViewPopUp(false);
    setIsViewResourceLink(true);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              View Contact details
            </div>
            <div
              className="ml-1 md:ml-3 cursor-pointer shrink-0"
              onClick={() => handleClosePopup()}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Name
              </label>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedUser?.name}
              </span>
            </div>
            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Email
              </label>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedUser?.email}
              </span>
            </div>

            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Eligibility Conditions
              </label>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                <span
                  className="cursor-pointer"
                  onClick={() =>
                    handleViewLink(selectedUser.eligibilityCondition)
                  }
                >
                  <ExternalLinkIcon />
                </span>
              </span>
            </div>

            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Other Conditions
              </label>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                <span
                  className="cursor-pointer"
                  onClick={() => handleViewLink(selectedUser.otherCondition)}
                >
                  <ExternalLinkIcon />
                </span>
              </span>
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

export default View;
