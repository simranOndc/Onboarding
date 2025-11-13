import React, { useEffect } from "react";
import swal from "sweetalert";
import errorIcon from "./Error.svg";
import blueTickIcon from "./blueTickIcon.svg";

import CloseIcon from "../icons/CloseIcon";
import "./swal-alert-msg.css";

export const ToastMessages = (
  msgData,
  normalInfo = false,
  title = "",
  cancelBtn,
  submitBtn
) => {
  return normalInfo
    ? swal({
        text: msgData,
        buttons: {
          yes: {
            text: "Ok",
            value: true,
          },
          closeModal: true,
        },
      })
    : swal({
        title: title,
        text: msgData,
        buttons: {
          no: {
            text: cancelBtn || "No",
            value: false,
          },
          yes: {
            text: submitBtn || "Yes",
            value: true,
          },
          closeModal: true,
          defeat: false,
        },
      });
};

export function ToastSucessMsg({ msgData, isSuccess, setState, time = 3000 }) {
  // Function to show success message
  const heading = "Success!";

  // Set timeout to hide success message
  useEffect(() => {
    setTimeout(() => {
      setState("");
    }, time);
  }, [msgData]);

  return (
    <div className="mx-auto max-w-[2100px]">
      <div
        className="fixed flex gap-[16px] right-[24px] bg-colorWhite rounded-[20px] top-[122px]                       
      w-[calc(100% - 40px)] md:right-[43px]  z-[99] rounded-[12px] p-[16px] max-w-[453px] shadow-[0_0_20px_0_rgba(0,0,0,0.05)]"
      >
        <div className="h-[56px] w-[56px] flex items-center justify-center shrink-0">
          <img src={isSuccess ? blueTickIcon : errorIcon} alt="Tick" />
        </div>
        <div>
          <h3 className="text-[20px] mb-[8px] font-bold leading-[20px]">
            {isSuccess ? heading : "Error!"}
          </h3>
          <p className="text-[14px] leading-[19px]">
            {msgData
              ? msgData
              : "Your details has been submitted. Our team will connect you shortly."}
          </p>
        </div>
        <div onClick={() => setState("")} className="cursor-pointer shrink-0">
          <CloseIcon />
        </div>
      </div>
    </div>
  );
}
