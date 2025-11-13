import React, { useEffect } from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";

const View = ({
  setShowViewPopUp,
  selectedUser,
  setIsViewResourceLink,
  setViewResourceLinkData,
}) => {
  // Handles closing the popup and removing the overflow-hidden class from the body
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowViewPopUp(false);
  };

  // Handles viewing links by setting the link data and changing the view state
  const handleViewLink = (list) => {
    setViewResourceLinkData(list);
    setShowViewPopUp(false);
    setIsViewResourceLink(true);
  };

  // Adds overflow-hidden class to body when component mounts and removes it when unmounts
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <>
      <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
        <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
          <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
            <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-10p">
              <div className="font-bold text-xl text-colorLightBlack">
                View Details
              </div>
              <div
                className="ml-1 md:ml-3 cursor-pointer shrink-0"
                onClick={() => handleClosePopup()}
              >
                <CloseIcon />
              </div>
            </div>
            {/* for scroll add this class: overflow-y-auto flex-auto */}
            <div className="px-24p pt-14p pb-4p relative overflow-y-auto flex-auto">
              <div className="border border-colorGreyLight border-b-0 rounded-[4px] overflow-hidden">
                <div className="border border-colorGreyLight border-x-0 border-t-0">
                  <label className="text-colorDarkGrey text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    Name
                  </label>
                  <span className="text-colorLightBlack text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    {selectedUser?.name}
                  </span>
                </div>
                <div className="border border-colorGreyLight border-x-0 border-t-0">
                  <label className="text-colorDarkGrey text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    Email ID
                  </label>
                  <span className="text-colorLightBlack text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    {selectedUser?.email}
                  </span>
                </div>

                <div className="border border-colorGreyLight border-x-0 border-t-0">
                  <label className="text-colorDarkGrey text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    Eligibility Terms & Conditions
                  </label>
                  <span className="text-colorLightBlack text-sm w-3/6 py-1 px-12p inline-block align-middle">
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
                  <label className="text-colorDarkGrey text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    Offer Details
                  </label>
                  <span className="text-colorLightBlack text-sm w-3/6 py-1 px-12p inline-block align-middle">
                    <span
                      className="cursor-pointer"
                      onClick={() =>
                        handleViewLink(selectedUser.otherCondition)
                      }
                    >
                      <ExternalLinkIcon />
                    </span>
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
    </>
  );
};

export default View;
