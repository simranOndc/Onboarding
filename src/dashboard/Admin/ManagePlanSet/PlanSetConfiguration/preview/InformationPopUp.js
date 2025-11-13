import React from "react";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../../common/submitBtn";

const InformationPopUp = ({
  title = "Information",
  setShowInformationPopUp,
  informationPopUpData,
}) => {
  const handleClosePopup = () => {
    setShowInformationPopUp(false);
  };

  return (
    <div className="bg-[#000000] bg-opacity-60 fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-24p pb-24p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div
              className="list-style"
              dangerouslySetInnerHTML={{
                __html: informationPopUpData?.tooltip,
              }}
            />
          </div>

          <div className="p-24p pt-0 flex justify-center">
            <SubmitBtn
              type="button"
              name="Close"
              className="button-outline px-2 min-w-[240px]"
              onClickFunc={handleClosePopup}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InformationPopUp;
