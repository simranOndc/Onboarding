import React, { useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn/index";

const SettingsPopup = ({
  closePopup,
  setShowMsg,
  setIsSuccess,
  messageData,
  getListing,
  is_admin,
}) => {
  //  State variables for managing form data and error handling
  const [inputData, setInputData] = useState({
    app: messageData?.networkSettings?.is_notification_enable ? 1 : 0,
    email: messageData?.networkSettings?.is_email_enable ? 1 : 0,
    whatsapp: messageData?.networkSettings?.is_whatsapp_enable ? 1 : 0,
  });

  // Function to handle closing of popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden"); // Effect to disable scrolling on body when popup is open
    closePopup(false);
  };

  // Function to handle user input for email field
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.checked;
    setInputData({ ...inputData, [name]: value }); // Setting input data
  };

  // Function to submit form data
  const submit = async () => {
    const payload = {
      is_notification_enable: inputData?.app ? 1 : 0,
      is_email_enable: inputData?.email ? 1 : 0,
    };
    const data = await apiCallPost(
      is_admin ? URLS.ADMIN_NOTIFICATION_SETTING : URLS.NP_NOTIFICATION_SETTING,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      await getListing();
      handleClosePopup();
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[664px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p pt-24p pb-12p">
            <div className="font-bold text-xl text-colorLightBlack">
              Settings{" "}
              <p className="font-normal text-colorDarkGrey text-sm">
                Choose where you get notified
              </p>
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-12p pb-4p relative overflow-y-auto flex-auto">
            <div className="mb-24p flex justify-between border border-t-0 border-x-0 border-colorDarkGrey/10 pb-10p">
              <div className="text-sm font-bold text-colorGrey">
                In App Notifications{" "}
                <span className="font-normal text-colorDarkGrey block">
                  Delivered inside the portal
                </span>
              </div>
              <div className="inline-block">
                <label className="switch">
                  <input
                    type="checkbox"
                    name="app"
                    checked={inputData?.app}
                    onChange={(e) => handleChange(e)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
            <div className="mb-24p flex justify-between border border-t-0 border-x-0 border-colorDarkGrey/10 pb-10p">
              <div className="text-sm font-bold text-colorGrey">
                Email{" "}
                <span className="font-normal text-colorDarkGrey block">
                  Sent on your primary email
                </span>
              </div>
              <div className="inline-block">
                <label className="switch">
                  <input
                    type="checkbox"
                    name="email"
                    checked={inputData?.email}
                    onChange={(e) => handleChange(e)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Save Changes"
              onClickFunc={() => submit()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPopup;
