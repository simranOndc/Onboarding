import React from "react";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";
import { useNavigate } from "react-router-dom";

const KycPopup = ({ kycPopupClose }) => {
  const navigate = useNavigate();
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000] bg-opacity-60">
      <div
        className={`max-w-[90%] md:max-w-[526px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full`}
      >
        <div className="p-24p rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between font-bold text-[20px] text-[#000000] leading-[100%]">
            <div>Your Attention is Needed</div>

            <div className="cursor-pointer" onClick={kycPopupClose}>
              <CloseIcon />
            </div>
          </div>
          <div className="w-[95%] mb-[20px] font-normal text-[14px] text-[#4D4D4D] leading-[20px]">
            Please address the following items to ensure uninterrupted access to
            all ONDC participant portal features:
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div
            className={`border border-solid border-colorGrey/[0.12] font-[500] text-[13px] text-[#000000] leading-[20px] p-[12px] rounded relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            <div>
              KYC Verification: You have not yet completed the KYC section with
              your organisation profile. Kindly fill in and complete the
              relevant KYC details section.
            </div>

            <div className="mt-[10px] max-w-[36%]">
              <SubmitBtn
                type="button"
                name="Complete KYC Now"
                onClickFunc={() => navigate("/profile#kyc-section")}
                className="w-full !pl-[0px] !text-[14px] !leading-[16px]"
                isIcon={true}
              />
            </div>
          </div>

          <div className="flex flex-col-reverse md:flex-row justify-center flex-wrap md:flex-nowrap mt-[20px]">
            <div className="w-[24%]">
              <SubmitBtn
                type="button"
                name="Dismiss"
                onClickFunc={kycPopupClose}
                className="w-full !text-[#374151] !bg-white !border !border-solid !border-colorGrey/[0.12]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KycPopup;
