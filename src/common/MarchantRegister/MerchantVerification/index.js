import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { apiCallPost } from "../../../utils/api";
import { isValidMob } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CanvasCaptcha from "../../Captcha";
import TextInput from "../../FormsFields/TextInput/TextInput";
import ArrowRightAlt from "../../icons/ArrowRightAlt";
import TickIcon from "../../icons/TickIcon";
import SlickSlider from "../../login/slider";
import OtpInputs from "../../otpInput/OtpInput";
import SubmitBtn from "../../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const MerchantVerification = () => {
  // State variables for managing form data and error handling
  const navigate = useNavigate();
  const [mobClickNone, setMobClickNone] = useState(false);
  const [details, setDetails] = useState({
    mobile: "",
  });
  const [mobileOtpValue, setMobileOtpValue] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [vefData, setVefData] = useState({
    mobileBtn: false,
    mobileOTPshow: false,
    mobileVerified: false,
    mobileOTPerror: false,
    otp: "",
  });
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [renderCaptcha, setRenderCaptcha] = useState(true);

  // Function to change captcha
  useEffect(() => {
    if (!vefData?.mobileVerified) {
      let _mobileOtpValue = mobileOtpValue.join("");
      if (_mobileOtpValue.length > 5) {
        verifyMobileOTP();
      }
    }
  }, [mobileOtpValue]);

  // Function to handle user input for mobile field
  const handleChange = (name, value) => {
    setDetails((prev) => {
      return { ...prev, [name]: value };
    });
    let tempData = { ...vefData };
    if (name === "mobile") {
      tempData.mobileOTPshow = false;
      tempData.mobileVerified = false;
      tempData.mobileOTPerror = false;
    }

    handleVerificationButton(name, value, tempData); // Function to handle verification button
  };

  // Function to verify mobile OTP
  const verifyMobileOTP = async () => {
    let temp = mobileOtpValue.join("");
    const payload = {
      mobile: details?.mobile,
      otp: temp,
    };
    const data = await apiCallPost(
      // API call to verify mobile OTP
      URLS.POST_VERIFY_MOBILE_OTP,
      payload,
      false,
      false
    );
    // Handling response from API
    if (data?.status === 200 && data?.data?.status === "success") {
      setVefData({
        ...vefData,
        mobileOTPshow: false,
        mobileVerified: true,
        mobileOTPerror: false,
      });
    } else {
      setVefData({
        ...vefData,
        mobileVerified: false,
        mobileOTPerror: true,
      });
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
  // Function to handle verification button
  const handleVerificationButton = (name, value, tempData) => {
    if (name === "mobile" && !tempData.mobileVerified) {
      setVefData({ ...tempData, mobileBtn: isValidMob(value) });
    }
  };
  // Function to show mobile OTP
  const showMobileOTP = async () => {
    setVefData({
      ...vefData,
      mobileVerified: false,
    });
    setMobClickNone(true);
    const payload = {
      mobile: details.mobile,
    };
    const response = await apiCallPost(
      // API call to send mobile OTP
      URLS.MERCHANT_SENT_MOBILE_OTP,
      payload,
      false,
      false
    );
    // Handling response from API
    if (response?.status === 200 && response?.data?.status === "success") {
      setMobClickNone(false); // Function to handle verification button
      setVefData({
        ...vefData,
        mobileOTPshow: true,
        mobileOTPerror: false,
      });
    } else {
      setMobClickNone(false); // Function to handle verification button
    }
  };

  // Function to validate form fields
  const ValidateForm = () => {
    let localErr;
    if (!isValidMob(details?.mobile) || isCaptchError) {
      localErr = false;
    } else {
      localErr = true;
    }

    return localErr;
  };
  // Function to change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };
  // Function to handle form submission
  const continueSubmit = async () => {
    if (isValidMob(details?.mobile) && !vefData.mobileVerified) {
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
    if (ValidateForm() && vefData.mobileVerified) {
      setResetCaptcha(!resetCaptcha);
      navigate("/merchant-interest", { state: details?.mobile });
      setDetails({ mobile: "" });
    } else {
      changeCaptcha(); // Function to change captcha
    }
  };

  return (
    <div className="container-fluid">
      <div className={`${tailwindClass.signup_wrapper}`}>
        <div className={`${tailwindClass.signup_left}`}>
          <SlickSlider />
        </div>
        <div className={`${tailwindClass.signup_right}`}>
          <div className={`${tailwindClass.signup_rightInner}`}>
            <div className={`${tailwindClass.top_box}`}>
              <img
                src="/img/ondc-logo-blue.svg"
                className="block mb-20p md:mb-0 md:hidden m-auto"
                alt=""
              />
              <div className={`${tailwindClass.heading_xl}`}>Unsubscribe</div>
              <p className={`${tailwindClass.text_1}`}>
                This will remove your details which are being shown to Network
                Participants.{" "}
              </p>
              <p className={`${tailwindClass.text_1}`}>
                Enter your registered mobile number
              </p>

              <div className="form_row relative mobileField">
                <ul className="border border-colorGrey flex justify-between align-middle absolute left-0 mr-0 md:mr-12p py-[9px] px-8p lg:px-12p border-colorGrey/20 rounded min-w-[80px] lg:min-w-[117px]">
                  <li className="flex justify-around items-center w-full pr-0 lg:pr-[12px]">
                    <span className="md:text-base text-colorDarkBlue font-bold text-xs">
                      IND
                    </span>
                    +91
                    {/* <DropDownIcon /> */}
                  </li>
                </ul>
                <TextInput
                  type={"text"}
                  label="Mobile Number "
                  name="mobile"
                  validationType="mobile"
                  value={details?.mobile}
                  onChange={(e) => {
                    if (
                      e.target.value.length <= 10 &&
                      (/^\d+$/.test(e.target.value) || !e.target.value)
                    ) {
                      handleChange("mobile", e.target.value);
                    }
                  }}
                  errorMessage="Please enter valid mobile"
                  className="padding-right-9 mobileNoInput"
                  required={true}
                />
                {vefData.mobileBtn ? (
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
              )}
              <SubmitBtn
                type="submit"
                className={`${tailwindClass.signup_submit_btn} ${
                  !ValidateForm() && "disable"
                }`}
                name="Remove my details from this list"
                submitOnEnter={ValidateForm()}
                onClickFunc={continueSubmit}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantVerification;
