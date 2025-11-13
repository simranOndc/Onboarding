import React, { useState } from "react";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const initial_data = {
  remark: "",
  meeting_link: "",
};

const DemoRequestAcceptPopup = ({
  closePopup,
  innerSelectedItem,
  setShowMsg,
  setIsSuccess,
  getDemoRequestList,
  rescheduleAPI = () => {},
  reschedulePopup = false,
}) => {
  const [inputs, setInputs] = useState(initial_data);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs({ ...inputs, [name]: value });
  };

  const submitHandler = () => {
    if (reschedulePopup) {
      rescheduleAPI(inputs);
    } else {
      callAcceptAPI();
    }
  };

  const callAcceptAPI = async () => {
    const payload = {
      book_demo_id: innerSelectedItem.book_demo_id,
      remark: inputs.remark,
      meeting_link: inputs.meeting_link,
    };
    const response = await apiCallPost(
      URLS.ADMIN_DEMO_ACCEPT_SLOT,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      await getDemoRequestList();
      setIsSuccess(true);
      setShowMsg(response?.data?.data?.message);
      closePopup();
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">Accept</div>
            <div className="flex">
              <div className="ml-3 cursor-pointer" onClick={() => closePopup()}>
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="mt-24p text-center">
            Are you sure you want to Accept this request?
          </div>
          <div className="px-24p pt-24p pb-4p relative">
            <TextInput
              className=""
              label="Meeting Link"
              name="meeting_link"
              validationType="name"
              value={inputs.meeting_link}
              onChange={(e) => handleChange(e)}
              errorMessage="Please enter valid Meeting Link"
              required={true}
            />
            <TextInput
              className=""
              label="Remark"
              name="remark"
              maxLength={500}
              value={inputs.remark}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className="p-24p pt-0 text-center m-auto">
            <SubmitBtn
              type="submit"
              name="Accept"
              onClickFunc={() => submitHandler()}
              className={`min-w-[220px] ${!inputs.meeting_link && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoRequestAcceptPopup;
