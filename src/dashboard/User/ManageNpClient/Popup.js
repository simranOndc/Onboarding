import React from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const Popup = ({
  setChildToParentValue,
  isAccept,
  setIsAccept,
  innerselectedUser,
  setIsSuccess,
  setShowMsg,
  getOfferList,
  getExpandedList,
  expandedSelectedData,
}) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setIsAccept(false);
  };

  const submitHandler = async () => {
    const payload = {
      alliance_id: innerselectedUser.alliance_id,
      status: isAccept ? 1 : 3,
    };
    const res = await apiCallPost(URLS.CONFIG_UNMAPPED_STATUS, payload, true);
    if (res?.status === 200) {
      setIsSuccess(true);
      setShowMsg(res.data.data.message);
    }
    document.body.classList.remove("overflow-hidden");
    setIsAccept(false);
    getOfferList();
    getExpandedList(expandedSelectedData.entity_id);
    setChildToParentValue(false);
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {isAccept ? "Accept Config" : "Reject Config"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-4p pb-4p relative">
            <div className="mb-20p text-center">
              {isAccept
                ? "Are you sure you want to Accept the selected Config?"
                : "Are you sure you want to Reject the selected Config?"}
            </div>
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="No"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Yes"
              onClickFunc={() => submitHandler()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;
