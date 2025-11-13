import React from "react";
import { isEmpty } from "../../../utils/common";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";

const DeleteRolePopup = (props) => {
  // Destructuring props
  const { popupMsg, setIsFlag, onSubmit, selectedUser } = props;

  // Function to get popup message based on user details
  let getPopUpMsg = (ids) => {
    let value;
    if (ids?.canEnable) {
      value = `Are you sure you want to change the status to “Enable” for ${selectedUser?.name}?`;
    } else {
      if (ids?.onlySPOC === false && ids?.canDisable === true) {
        value = `Would you like to change the status to “Disable” for ${selectedUser?.name}? Disabling will unmap the user from all assigned Interests.`;
      } else if (ids?.onlySPOC === true && ids?.canDisable === false) {
        value = `To change the status to “Disable”, please assign another SPOC to the verticals listed below, as ${selectedUser?.name} is sole SPOC for these verticals.`;
      } else if (ids?.canDisable === true) {
        value = `Are you sure you want to change the status to “Disable” for ${selectedUser?.name}?`;
      }
    }
    return value;
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60">
      <div
        className={`max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full ${
          isEmpty(popupMsg?.userDetails)
            ? "md:max-w-[514px]"
            : "lg:max-w-[730px]"
        }`}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Change Status
            </div>
            <div className="cursor-pointer" onClick={() => setIsFlag(false)}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            {popupMsg && (
              <p className="mb-1 text-center">{getPopUpMsg(popupMsg)}</p>
            )}
            {!isEmpty(popupMsg?.userDetails) && (
              <div className="overflow-y-hidden overflow-x-auto hide-scrollbar flex">
                <div className="px-12p border border-[#333333]/12 rounded-[12px] flex flex-col flex-auto">
                  {popupMsg?.userDetails?.map((item, i) => {
                    return (
                      <div key={i} className="py-12p">
                        <ul className="border border-orangeColor bg-orangeColor/20 flex py-[7px] rounded">
                          {item?.roleName && (
                            <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                              <span className="text-colorGrey font-normal">
                                Role -
                              </span>{" "}
                              {item.roleName}
                            </li>
                          )}
                          {item?.category_name && (
                            <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                              <span className="text-colorGrey font-normal">
                                Domain -
                              </span>{" "}
                              {item.category_name}
                            </li>
                          )}
                          {item?.transaction_type_name && (
                            <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                              <span className="text-colorGrey font-normal">
                                Transaction Type -
                              </span>{" "}
                              {item.transaction_type_name}
                            </li>
                          )}
                          {item?.api_version_name && (
                            <li className="min-w-[140px] text-sm font-bold color-[#484D68] px-12p whitespace-nowrap">
                              <span className="text-colorGrey font-normal">
                                API -
                              </span>{" "}
                              {item?.api_version_name}
                            </li>
                          )}
                        </ul>
                        {item?.vertical && (
                          <p className="text-sm mt-8p">
                            <span className="text-colorGrey font-normal">
                              Vertical Name -
                            </span>{" "}
                            {item?.vertical}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          <div className="p-24p flex justify-center">
            <div className="w-full mx-[10px] md:w-1/2">
              <SubmitBtn
                type="button"
                name={isEmpty(popupMsg?.userDetails) ? "No" : "Close"}
                className="button-outline"
                onClickFunc={() => setIsFlag(false)}
              />
            </div>

            {isEmpty(popupMsg?.userDetails) && (
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Yes"
                  className="button-large ease-in duration-300"
                  onClickFunc={onSubmit}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteRolePopup;
