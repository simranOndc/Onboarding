import React, { useState } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { URLS } from "../../../../utils/endpoints";
import { apiCallPost } from "../../../../utils/api";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import { checkValidation } from "../../../../utils/common";

const InactivePopup = ({
  setChildToParentValue,
  selectedRow,
  inactiveHandler = () => {},
  unmapMode = "",
}) => {
  const [textValue, setTextValue] = useState("");

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  const submitHandler = async (value) => {
    if (unmapMode) {
      inactiveHandler();
    } else {
      const payload = {
        deactivate_planset_id: selectedRow?.config_planset_id,
        activate_planset_id: value,
      };
      const res = await apiCallPost(URLS.INACTIVE_PLANITEM, payload, true);
      if (res?.status === 200) {
        inactiveHandler(res?.data?.data?.message);
      }
    }
  };

  let content1;
  let content2;
  switch (unmapMode) {
    case "":
      content1 = "Mark Inactive";
      content2 =
        "To mark this plan-set as inactive, kindly associate another  plan-set with this configuration.";
      break;
    case "unmapMode":
      content1 = "Unmap Plan Item";
      content2 = "Are you sure you want to Unmap Plan Item from this Plan Set?";
      break;
    case "unmappedReqList":
      content1 = "Unmap Requirement";
      content2 =
        "Are you sure, you want to Un-map the requirement from plan-item in this plan set?";
      break;
    default:
  }

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {content1}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative">
            <div className="mb-20p text-center">{content2}</div>
            {unmapMode ? null : (
              <TextInput
                type="number"
                label={"Plan-Set-Id"}
                name="name"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                required={true}
                className=""
                validationType="number"
              />
            )}
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name={unmapMode ? "No" : "Cancel"}
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name={unmapMode ? "Yes" : "Map Plan-Set"}
              onClickFunc={() => submitHandler(textValue)}
              className={
                unmapMode
                  ? null
                  : checkValidation("number", textValue) && `${"disable"}`
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InactivePopup;
