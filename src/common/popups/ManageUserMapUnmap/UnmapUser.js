import React from "react";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";

const UnmapUser = ({ setUnmapUserPopUp }) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden"); // Remove class to body to prevent scrolling
    setUnmapUserPopUp(false); // Close popup
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[730px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Unmap User
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="overflow-y-hidden overflow-x-auto hide-scrollbar flex">
              <div className="px-12p border border-[#333333]/12 rounded-[12px] flex flex-col flex-auto">
                <div className="py-12p">
                  <ul className="border border-orangeColor bg-orangeColor/20 flex py-[7px] rounded">
                    <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                      <span className="text-colorGrey font-normal">Role -</span>{" "}
                      Role 1
                    </li>
                    <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                      <span className="text-colorGrey font-normal">
                        Domain -
                      </span>{" "}
                      Domain 1
                    </li>
                    <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                      <span className="text-colorGrey font-normal">
                        Transaction Type -
                      </span>{" "}
                      B2B
                    </li>
                    <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                      <span className="text-colorGrey font-normal">API -</span>{" "}
                      1.0
                    </li>
                  </ul>
                  <p className="text-sm mt-8p">
                    Vertical Name - <strong>Policy</strong>
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-20p text-center">
              <span>Please assign another SPOC to </span>{" "}
              <strong>“Policy”</strong>
              <span> vertical, as </span> <strong>“Amit Kumar”</strong>
              <span>is the sole SPOC of this vertical</span>
            </p>
          </div>
          <div className="p-24p flex justify-center">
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

export default UnmapUser;
