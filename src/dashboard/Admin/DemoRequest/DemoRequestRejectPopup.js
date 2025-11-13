import React, { useEffect, useState } from "react";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const DemoRequestRejectPopup = ({
  closePopup,
  setShowMsg,
  setIsSuccess,
  getDemoRequestList,
  innerSelectedItem,
  activePopup,
  REJECT_SLOT,
  APPROVE,
  REJECT_DEMO,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [remark, setRemark] = useState("");

  useEffect(() => {
    if (activePopup === REJECT_SLOT) {
      setTitle("Reject Slot");
      setDescription("Are you sure you want to Reject Slot for this request?");
    } else if (activePopup === REJECT_DEMO) {
      setTitle("Reject Demo");
      setDescription("Are you sure you want to Reject Demo for this request?");
    } else if (activePopup === APPROVE) {
      setTitle("Approve");
      setDescription("Are you sure you want to Approve this request?");
    }
  }, []);

  const submitHandler = async () => {
    const payload = {
      book_demo_id: innerSelectedItem.book_demo_id,
      remark: remark,
    };
    const url =
      activePopup === APPROVE
        ? URLS.ADMIN_DEMO_APPROVE_DEMO
        : activePopup === REJECT_DEMO
        ? URLS.ADMIN_DEMO_REJECT_DEMO
        : activePopup === REJECT_SLOT
        ? URLS.ADMIN_DEMO_REJECT_SLOT
        : "";
    const response = await apiCallPost(url, payload, true);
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
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div className="flex">
              <div className="ml-3 cursor-pointer" onClick={() => closePopup()}>
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="mt-24p text-center">{description}</div>
          <div className="px-24p pt-24p pb-4p relative">
            <TextInput
              className=""
              label="Remark"
              name="remark"
              maxLength={500}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />
          </div>
          <div className="p-24p pt-0 text-center m-auto">
            <SubmitBtn
              type="submit"
              name={activePopup === APPROVE ? "Approve" : "Reject"}
              onClickFunc={() => submitHandler()}
              className="min-w-[220px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoRequestRejectPopup;
