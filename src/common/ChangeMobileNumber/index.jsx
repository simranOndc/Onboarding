import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { apiCallPost } from "../../utils/api";
import { isValidMob, passwordPattern } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import TextInput from "../FormsFields/TextInput/TextInput";
import ArrowRightAlt from "../icons/ArrowRightAlt";
import DropDownIcon from "../icons/DropDownIcon";
import TickIcon from "../icons/TickIcon";
import OtpInputs from "../otpInput/OtpInput";
import SubmitBtn from "../submitBtn";
import SuccessfullChange from "./SuccessfullChange";
import { tailwindClass } from "./tailwindClasses";

const ChangeMobileNumber = () => {
  // Hook for navigation
  const navigate = useNavigate();
  // State variables for managing form data and user input
  const initialDetails = {
    currentPassword: "",
    oldMobileNumber: "",
    newMobileNumber: "",
  };
  const [mobileOtpValue, setMobileOtpValue] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  // State variables for managing form data and user input
  const [mobClickNone, setMobClickNone] = useState(false);
  const [changeMobDetails, setChangeMobDetails] = useState(initialDetails);
  const [error, setError] = useState(false);
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [renderCaptcha, setRenderCaptcha] = useState(true);
  const [isVerifyCurrentPassword, setIsVerifyCurrentPassword] = useState(false);
  const [isChangeMobNum, setIsChangeMobNum] = useState({
    status: false,
    message: "",
  });
  const [vefData, setVefData] = useState({
    mobileBtn: false,
    mobileOTPshow: false,
    mobileVerified: false,
    mobileOTPerror: false,
    otp: "",
  });

  // Function to validate mobile number
  useEffect(() => {
    let _mobileOtpValue = mobileOtpValue.join("");
    if (_mobileOtpValue.length > 5) {
      verifyMobileOTP();
    }
  }, [mobileOtpValue]);

  // Function to verify mobile OTP
  const verifyMobileOTP = async () => {
    let temp = mobileOtpValue.join("");
    const payload = {
      mobile: changeMobDetails?.newMobileNumber,
      otp: temp,
    };
    const data = await apiCallPost(
      URLS.POST_VERIFY_MOBILE_OTP,
      payload,
      false,
      false
    );
// Compare this snippet from src/common/ChangeMobileNumber/index.jsx:
    if (data?.status === 200 && data?.data?.status === "success") {
      setVefData({
        ...vefData,
        mobileOTPshow: false,
        mobileVerified: true,
        mobileOTPerror: false,
      });
    } else {
      setVefData({ ...vefData, mobileOTPerror: true });
      const msg = data?.response?.data?.error?.message?.err_msg;
      swal({
        text: msg || "Incorrect OTP. Please try again",
        buttons: {
          yes: {
            text: "Ok",
            value: true,
          },
          closeModal: true,
        },
      });
    }
  };
// Compare this snippet from src/common/ChangeMobileNumber/index.jsx:
  const showMobileOTP = async () => {
    setMobClickNone(true);
    const payload = {
      mobile: changeMobDetails.newMobileNumber,
    };
    const response = await apiCallPost(
      URLS.POST_SEND_MOBILE_OTP,
      payload,
      false,
      false
    );
// Compare this snippet from src/common/ChangeMobileNumber/index.jsx:
    if (response?.status === 200 && response?.data?.status === "success") {
      setMobClickNone(false);
      setVefData({
        ...vefData,
        mobileOTPshow: true,
        mobileOTPerror: false,
      });
    } else {
      setMobClickNone(false);
    }
  };

  //  Function to change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };

  // Function to handle user input
  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setChangeMobDetails((prv) => {
      return { ...prv, [name]: value.trim() };
    });
    let tempData = { ...vefData };
    if (name === "newMobileNumber") {
      tempData.mobileOTPshow = false;
      tempData.mobileVerified = false;
      tempData.mobileOTPerror = false;
    }

    handleVerificationButton(name, value, tempData);
  };
  // Function to handle verification button
  const handleVerificationButton = (name, value, tempData) => {
    if (name === "newMobileNumber" && !tempData.mobileVerified) {
      setVefData({ ...tempData, mobileBtn: isValidMob(value) });
    }
  };
  // Function to check errors in form
  const checkErrors = () => {
    let localErr;
    if (
      !isVerifyCurrentPassword ||
      isCaptchError ||
      !changeMobDetails.newMobileNumber ||
      changeMobDetails.oldMobileNumber === changeMobDetails.newMobileNumber
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    if (
      isValidMob(changeMobDetails?.newMobileNumber) &&
      !vefData.mobileVerified
    ) {
      localErr = true;
      swal({
        text: "Please verify mobile",
        buttons: {
          yes: {
            text: "Ok",
            value: true,
          },
          closeModal: true,
        },
      });
    }
    return localErr;
  };
// Submit function with checking errors
  const onSubmit = async () => {
    if (!isVerifyCurrentPassword) {
      verifyCurrentPassword();
    } else {
      const Err = checkErrors();
      setResetCaptcha(!resetCaptcha);
      changeCaptcha();
      if (!Err) {
        let payload = {
          password: changeMobDetails.currentPassword,
          old_mobile: changeMobDetails.oldMobileNumber,
          new_mobile: changeMobDetails.newMobileNumber,
        };
        const data = await apiCallPost(
          URLS.POST_CHANGE_MOBILE_NUMBER,
          payload,
          true
        );
        if (data.status === 200 && data.data.data) {
          setError(false);
          setChangeMobDetails({ ...changeMobDetails, newMobileNumber: "" });
          setIsChangeMobNum({
            status: true,
            message: data?.data?.data?.message,
          });
        }
      } else {
        setError(true);
      }
    }
  };
// verify CurrentPassword function
  const verifyCurrentPassword = async () => {
    let payload = {
      password: changeMobDetails.currentPassword,
    };

    const response = await apiCallPost(
      URLS.POST_CURRENT_PASSWORD_VERIFY,
      payload,
      true
    );
    if (response?.status === 200 && response?.data?.status === "success") {
      const mobileNo = response?.data?.data?.mobile;
      setIsVerifyCurrentPassword(true);
      setChangeMobDetails({ ...changeMobDetails, oldMobileNumber: mobileNo });
    }
  };
// Redirect to home function
  const redirectToHome = () => {
    setIsChangeMobNum({ ...isChangeMobNum, status: false });
    navigate("/");
  };

  return (
    <div className="body-bg-gray pt-24p pb-2">
      <div className="container">
        <div className="rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full max-w-[488px] mx-auto">
          <div className="text-md mb-6p text-colorLightBlack font-bold">
            Change Mobile Number
          </div>
          <div className="text-sm mb-1 md:mb-2">
            Please fill the below details to change mobile number
          </div>
          {!isVerifyCurrentPassword ? (
            <div className="form_row relative mobileField">
              <TextInput
                className="padding-right-9 mobileNoInput"
                label="Current Password"
                name="currentPassword"
                type="password"
                validationType="password"
                value={changeMobDetails?.currentPassword}
                onChange={(e) => {
                  if (e.target.value.length <= 15) {
                    handleLogin(e);
                  }
                }}
                error={error}
                errorMessage="Please enter valid Current Password"
                required={true}
              />
            </div>
          ) : (
            <>
              <div className="form_row relative mobileField">
                <ul className="border border-colorGrey flex justify-between align-middle absolute left-0 mr-0 md:mr-12p py-[9px] px-8p lg:px-12p border-colorGrey/20 rounded min-w-[80px] lg:min-w-[117px]">
                  <li className="flex justify-around items-center w-full pr-0 lg:pr-[12px]">
                    <span className="md:text-base text-colorDarkBlue font-bold text-xs">
                      IND
                    </span>
                    +91
                    <DropDownIcon />
                  </li>
                </ul>
                <TextInput
                  type={"text"}
                  label="Old Mobile Number "
                  name="oldMobileNumber"
                  validationType=""
                  value={changeMobDetails?.oldMobileNumber}
                  className="disable padding-right-9 mobileNoInput"
                  required={false}
                />
              </div>
              <div className="form_row relative mobileField">
                <ul className="border border-colorGrey flex justify-between align-middle absolute left-0 mr-0 md:mr-12p py-[9px] px-8p lg:px-12p border-colorGrey/20 rounded min-w-[80px] lg:min-w-[117px]">
                  <li className="flex justify-around items-center w-full pr-0 lg:pr-[12px]">
                    <span className="md:text-base text-colorDarkBlue font-bold text-xs">
                      IND
                    </span>
                    +91
                    <DropDownIcon />
                  </li>
                </ul>
                <TextInput
                  type={"text"}
                  label="New Mobile Number "
                  name="newMobileNumber"
                  validationType="mobile"
                  value={changeMobDetails?.newMobileNumber}
                  onChange={(e) => {
                    if (
                      e.target.value.length <= 10 &&
                      (/^\d+$/.test(e.target.value) || !e.target.value)
                    ) {
                      handleLogin(e);
                    }
                  }}
                  errorMessage="Please enter valid new mobile number"
                  className="padding-right-9 mobileNoInput"
                  required={true}
                />
                {changeMobDetails?.newMobileNumber &&
                  isValidMob(changeMobDetails?.newMobileNumber) &&
                  changeMobDetails?.oldMobileNumber ===
                    changeMobDetails?.newMobileNumber && (
                    <span className="text-sm ml-[128px] text-errorColor mt-[-18px] mb-24p block">
                      New Mobile Number cannot be the same as the old one
                    </span>
                  )}
                {vefData.mobileBtn &&
                changeMobDetails?.oldMobileNumber !==
                  changeMobDetails?.newMobileNumber ? (
                  <div
                    className={`${tailwindClass.signup_otp} ${
                      mobClickNone && "pointer-events-none"
                    }`}
                    onClick={() => {
                      if (!vefData.mobileOTPshow && !vefData.mobileVerified) {
                        showMobileOTP();
                      }
                    }}
                  >
                    {vefData?.mobileVerified ? (
                      <span className="flex gap-4p h-20p">
                        Verified{" "}
                        <span className={`${tailwindClass.signup_otp_span}`}>
                          <TickIcon />
                        </span>
                      </span>
                    ) : vefData?.mobileOTPshow ? (
                      <span>OTP Sent</span>
                    ) : (
                      <span className="cursor-pointer">
                        Get OTP to Verify{" "}
                        <span className={`${tailwindClass.signup_otp_span}`}>
                          <ArrowRightAlt
                            color={"#317021"}
                            width={15}
                            height={14}
                          />
                        </span>
                      </span>
                    )}
                  </div>
                ) : (
                  ""
                )}
                {vefData.mobileOTPshow ? (
                  <OtpInputs
                    otp="mobileOtp"
                    setMobileOtpValue={setMobileOtpValue}
                    resendOTP={showMobileOTP}
                    className={vefData.mobileOTPerror ? "ondc-error" : ""}
                  />
                ) : (
                  ""
                )}
              </div>
              {renderCaptcha ? (
                <CanvasCaptcha
                  setIsCaptchError={setIsCaptchError}
                  className={"mt-[24px]"}
                  resetCaptcha={resetCaptcha}
                />
              ) : (
                ""
              )}{" "}
            </>
          )}
          <SubmitBtn
            type="submit"
            className={`${tailwindClass.signin_submit_btn} ${
              (!isVerifyCurrentPassword
                ? !passwordPattern.test(changeMobDetails?.currentPassword)
                : isCaptchError ||
                  !changeMobDetails?.newMobileNumber ||
                  !isValidMob(changeMobDetails?.newMobileNumber) ||
                  changeMobDetails?.oldMobileNumber ===
                    changeMobDetails?.newMobileNumber) && "disable"
            }`}
            name="Submit"
            onClickFunc={() => onSubmit()}
          />
        </div>
      </div>
      {isChangeMobNum?.status && (
        <SuccessfullChange
          message={isChangeMobNum?.message}
          setStateFunc={redirectToHome}
        />
      )}
    </div>
  );
};

export default ChangeMobileNumber;
