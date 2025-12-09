import { useEffect, useState } from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import SubmitBtn from "../../../common/submitBtn";
import { URLS } from "../../../utils/endpoints";
import { apiCallPost } from "../../../utils/api";

const AssignPopup = ({
  closePopup,
  selectedUser,
  userGroup = [],
  getInboxData,
  setShowMsg,
  setIsSuccess,
}) => {
  const [assignValue, setAssignValue] = useState({});
  useEffect(() => {
    document.body.classList.add("overflow-hidden");

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  const checkDisable = () => {
    let isValid = true;
    if (assignValue?.value) {
      isValid = false;
    }
    return isValid;
  };

  const submitHandler = async () => {
    const payload = {
      organisation_message_id: selectedUser?.organisation_message_id,
      updated_to: assignValue?.value,
    };
    const response = await apiCallPost(
      URLS.ADMIN_MESSAGES_REASSIGN,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      await getInboxData();
      setIsSuccess(true);
      setShowMsg(data);
      closePopup();
    }
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">Assign</div>
            <div className="ml-3 cursor-pointer" onClick={() => closePopup()}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative">
            <div className="sm:grid sm:grid-cols-1 sm:gap-x-12p ">
              <DropdownInput
               title ="Assign To"
                name="role_type"
                placeholder="Assign To"
                value={assignValue}
                options={userGroup}
                required={true}
                className=""
                onChange={(selectedOption) => setAssignValue(selectedOption)}
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select valid user group"
              />
            </div>
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={() => closePopup()}
            />
            <SubmitBtn
              type="submit"
              name="Send"
              onClickFunc={submitHandler}
              className={checkDisable() && `${"disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignPopup;
