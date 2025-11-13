import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import CircleWithCheck from "../icons/CircleWithCheck";
import MailTo from "../mailTo";
import SubmitBtn from "../submitBtn";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";

const Welcome = () => {
  const navigate = useNavigate(); // Hook for navigation
  const getMeData = useContext(PermissionContext);

  // Function to handle profile completion
  const profileCompleteHandler = async () => {
    getMeData?.resetData();
    const ctxData = await apiCallPost(URLS.POST_WECOME_SCREEN, {
      visit_welcome: 1,
    });
    if (ctxData?.status === 200) {
      getMeData?.getPermissions();
      navigate("/profile");
    }
  };

  // Function to handle later completion
  const doLaterHandler = async () => {
    getMeData?.resetData();
    const ctxData = await apiCallPost(URLS.POST_WECOME_SCREEN, {
      visit_welcome: 1,
    });
    if (ctxData?.status === 200) {
      getMeData?.getPermissions();
      navigate("/");
    }
  };

  return (
    <div className="flex justify-between flex-col min-h-screen">
      <div className="container">
        <div className="text-xl md:text-2xl font-bold flex items-center justify-center mb-[40px] mt-[40px] md:mb-[60px] md:mt-[60px]">
          <span>Welcome to</span>&nbsp;
          <img className="w-[108px]" src="img/ondc-logo-blue.svg" alt="" />
        </div>
        <div className="flex justify-center mb-2">
          <img src="img/welcome-img.svg" alt="" />
        </div>

        <div className="flex flex-wrap justify-center mb-3 gap-2">
          <span className="flex items-center">
            <CircleWithCheck className="mr-[10px]" /> Basic Information of
            Business.
          </span>
          <span className="flex items-center">
            <CircleWithCheck className="mr-[10px]" /> ONDC point of contact
            details.
          </span>
          <span className="flex items-center">
            <CircleWithCheck className="mr-[10px]" /> Roles on ONDC
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 mb-2">
          <SubmitBtn
            type="button"
            className="button-outline min-w-[196px]"
            name="I will do this later"
            onClickFunc={() => doLaterHandler()}
          />
          <SubmitBtn
            type="button"
            className="min-w-[196px]"
            name="Complete your profile"
            onClickFunc={() => profileCompleteHandler()}
          />
        </div>
      </div>
      <div className="container text-[#222] text-sm flex justify-center pt-1 pb-1">
        If you have any query contact us at&nbsp;
        <MailTo mail="team@ondc.org" label="team@ondc.org" />
      </div>
    </div>
  );
};

export default Welcome;
