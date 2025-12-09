/* eslint-disable no-unused-vars */

import moment from "moment/moment";
import { useEffect, useLayoutEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { login, logout } from "../../redux/login/loginSlice";
import { user } from "../../redux/userDetails/userSlice";
import { apiCallPost } from "../../utils/api";
import {
  INDIAN_CODE_LABEL,
  INDIAN_MOBILE_CODE,
  isEmpty,
  isValidMob,
  passwordPattern,
} from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import { removeCookie, setCookie } from "../CookieUtil";
import TextInput from "../FormsFields/TextInput/TextInput";
import InternationalMobile from "../InternationalMobile";
import { ToastMessages } from "../ToastMessages";
import ArrowRightAlt from "../icons/ArrowRightAlt";
import TickIcon from "../icons/TickIcon";
import OtpInputs from "../otpInput/OtpInput";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const VerifyUser = () => {
  let { id, organisation_id } = useParams(); // Hook for getting URL parameters

  const [countryCode, setCountryCode] = useState({
    label: `${INDIAN_CODE_LABEL} ${INDIAN_MOBILE_CODE}`,
    value: INDIAN_MOBILE_CODE,
  });

  const isLogin = useSelector((state) => state?.isLogin?.isLogin); // Selectors for getting login status and user details
  // const userData = useSelector((state) => state.userDetails.user); // Selectors for getting login status and user details
  const dispatch = useDispatch(); // Dispatch hook for dispatching actions
  const navigate = useNavigate(); // Navigate hook for navigation
  const logoutFunc = async () => {
    const logoutData = await apiCallPost(URLS.USER_LOGOUT, {}, true); // API call to logout user
    if (logoutData.status === 200) {
      removeCookie("token");
      dispatch(logout());
      dispatch(user({}));
    }
  };

  const redirectSetPassword = async () => {
    await logoutFunc();
    navigate(`/set-password/${id}/${organisation_id}`);
  };

  // Effect to check if user is already logged in
  useLayoutEffect(() => {
    if (isLogin) {
      redirectSetPassword();
    }
  }, []);

  useEffect(() => {
    // Function to check if the link is expired
    const isLinkExpired = async () => {
      const payload = {
        reset_code: id,
      };

      await apiCallPost(URLS.FORGOT_PASSWORD_VERIFY_CODE, payload, true).then(
        // API call to verify the reset code
        (data) => {
          if (data?.response?.data?.status === "error") {
            navigate("/login");
          }
        }
      );
    };
    isLinkExpired(); // Call the function to check if the link is expired
  }, [id]);

  // Initial state for login data
  const initialLoginData = {
    password: "",
    mobile: "",
    confirm_password: "",
    mobile_country_code: { label: "", value: "" },
  };

  // State variables for managing form data and error handling
  const [mobClickNone, setMobClickNone] = useState(false);
  const [loginData, setLoginData] = useState(initialLoginData);
  const [mobileOtpValue, setMobileOtpValue] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  // State variables for managing mobile verification data
  const [vefData, setVefData] = useState({
    mobileBtn: false,
    mobileOTPshow: false,
    mobileVerified: false,
    mobileOTPerror: false,
    otp: "",
  });
  const [isCaptchError, setIsCaptchError] = useState(true); // State variable for managing captcha error
  const [resetCaptcha, setResetCaptcha] = useState(true); // State variable for managing captcha error
  const [renderCaptcha, setRenderCaptcha] = useState(true); // State variable for managing captcha error

  useEffect(() => {
    // Function to check for errors in form fields
    let _mobileOtpValue = mobileOtpValue.join("");
    if (_mobileOtpValue.length > 5) {
      verifyMobileOTP();
    }
  }, [mobileOtpValue]);

  // Effect to check if user is already logged in
  // useEffect(() => {
  //   if (isLogin && !userData.is_admin) {
  //     navigate("/home");
  //   }
  //   if (isLogin && userData.is_admin) {
  //     navigate("/admin");
  //   }
  // }, []);

  // Function to verify mobile OTP
  const verifyMobileOTP = async () => {
    let temp = mobileOtpValue.join("");
    const payload = {
      mobile: loginData?.mobile,
      otp: temp,
    };
    const data = await apiCallPost(
      URLS.POST_VERIFY_MOBILE_OTP,
      payload,
      false,
      false
    );

    if (data?.status === 200 && data?.data?.status === "success") {
      setVefData({
        ...vefData,
        mobileOTPshow: false,
        mobileVerified: true,
        mobileOTPerror: false,
      });
    } else {
      setVefData({ ...vefData, mobileOTPerror: true }); // Set state variable for mobile OTP error
      const msg = data?.response?.data?.error?.message?.err_msg; // Set state variable for mobile OTP error
      ToastMessages(msg || "Incorrect OTP. Please try again", true); // Set state variable for mobile OTP error
    }
  };

  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setLoginData((prv) => {
      return { ...prv, [name]: value };
    });
    let tempData = { ...vefData };
    if (name === "mobile") {
      tempData.mobileOTPshow = false;
      tempData.mobileVerified = false;
      tempData.mobileOTPerror = false;
    }
    handleVerificationButton(name, value, tempData);
  };

  // Function to handle verification button
  const handleVerificationButton = (name, value, tempData) => {
    if (name === "mobile" && !tempData.mobileVerified) {
      setVefData({ ...tempData, mobileBtn: isValidMob(value) });
    }
  };

  // Function to show mobile OTP
  const showMobileOTP = async () => {
    setMobClickNone(true);

    const payload = {
      mobile: loginData.mobile,
    };
    const response = await apiCallPost(
      URLS.POST_SEND_MOBILE_OTP,
      payload,
      false,
      false
    );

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

  // Function to check for errors in form fields
  const checkErrors = () => {
    let hasError = false;

    // Basic validation checks
    const mobileEmpty = isEmpty(loginData?.mobile);
    const passwordInvalid =
      !loginData?.password || !passwordPattern.test(loginData?.password);
    const confirmPasswordInvalid =
      !loginData?.confirm_password ||
      loginData?.password !== loginData?.confirm_password;

    if (mobileEmpty || passwordInvalid || confirmPasswordInvalid) {
      hasError = true;
    }

    // Additional check for Indian mobile format
    const isIndianMobile = countryCode?.value === INDIAN_MOBILE_CODE;
    if (isIndianMobile && !isValidMob(loginData?.mobile)) {
      hasError = true;
    }

    // Check mobile verification status (specific to Indian numbers with valid format)
    if (
      isIndianMobile &&
      isValidMob(loginData?.mobile) &&
      !vefData?.mobileVerified
    ) {
      hasError = true;
      ToastMessages("Please verify mobile", true);
    }

    return hasError;
  };

  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    if (!Err) {
      let payload = {
        mobile: loginData?.mobile,
        password: loginData?.password?.trim(),
        confirm_password: loginData?.confirm_password,
        reset_code: id,
        organisation_id: organisation_id,
        mobile_country_code: String(countryCode?.value),
      };
      const data = await apiCallPost(URLS.VERIFY_USER, payload, false);
      if (data?.data?.data?.token) {
        setCookie(
          "token",
          data?.data?.data?.token,
          +data?.data?.data?.token_valid_hours
        );
        setCookie(
          "token_expire",
          moment().add(+data?.data?.data?.token_valid_hours, "hours"),
          +data?.data?.data?.token_valid_hours
        );
        dispatch(user({ ...data?.data?.data?.user }));
        setLoginData(initialLoginData);
        dispatch(login());
        navigate(data?.data?.data?.redirect_to);
      } else {
        console.log("");
      }
    }
    changeCaptcha();
  };

  // Function to reset captcha
  const ValidateForm = () => {
    let isValid = true;

    // Basic validation checks
    const mobileEmpty = isEmpty(loginData?.mobile);
    const passwordInvalid =
      !loginData?.password || !passwordPattern.test(loginData?.password);
    const confirmPasswordInvalid =
      !loginData?.confirm_password ||
      loginData?.password !== loginData?.confirm_password;

    // If Indian number, validate mobile format
    const isIndianNumber = countryCode?.value === INDIAN_MOBILE_CODE;
    const invalidIndianMobile =
      isIndianNumber && !isValidMob(loginData?.mobile);

    if (
      mobileEmpty ||
      passwordInvalid ||
      confirmPasswordInvalid ||
      isCaptchError ||
      invalidIndianMobile
    ) {
      isValid = false;
    }

    return isValid;
  };

  // Function to change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };
  return (
    <div className="container-fluid bg-[#fafafa]  md:min-h-[calc(100vh-75px)]">
      <div className={`${tailwindClass.signup_wrapper} `}>
        <div className={`${tailwindClass.signup_right}`}>
          <div
            className={`${tailwindClass.signup_rightInner} border-solid border-colorLightGrey shadow-grey bg-colorWhite p-1 md:p-2 mt-2`}
          >
            <div className="text-center mb-20p md:mb-40p">
              <img
                src="/img/ondc-logo-blue.svg"
                className="block mb-20p md:mb-0 md:hidden m-auto"
                alt=""
              />
              <div className={`${tailwindClass.signup_heading}`}>
                User Account Activation
              </div>
              <p className="text-base">
                Please fill the below details to user account activation
              </p>
            </div>
            <div className="form_row relative mobileField">
              <InternationalMobile
                loginData={loginData}
                handleLogin={handleLogin}
                countryCode={countryCode}
                setCountryCode={setCountryCode}
              />
              {countryCode.value == INDIAN_MOBILE_CODE && vefData.mobileBtn ? (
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
            <div className="form_row relative">
              <TextInput
                className=""
                type="password"
                label="Password "
                name="password"
                validationType="password"
                value={loginData?.password?.trim()}
                onChange={(e) => {
                  if (e.target.value.length <= 15) {
                    handleLogin(e);
                  }
                }}
                errorMessage={
                  !passwordPattern.test(loginData?.password) &&
                  loginData.password
                    ? "Password must be at least 8 characters and contain a mix of lowercase, uppercase, numbers, and special characters"
                    : "Please enter valid password"
                }
                required={true}
              />
              <div className="ondc-pwd-info mb-24p">
                <ul className="list-disc text-sm pl-15p">
                  <li>Between 8-15 characters without spacing</li>
                  <li>
                    Contains a combination of uppercase letters, lowercase
                    letters, numbers, and special characters
                  </li>
                </ul>
              </div>
            </div>
            <div className="form_row relative">
              <TextInput
                className=""
                type="password"
                label="Confirm Password "
                name="confirm_password"
                validationType="password"
                value={loginData?.confirm_password}
                onChange={(e) => {
                  if (e.target.value.length <= 15) {
                    handleLogin(e);
                  }
                }}
                errorMessage="Please enter valid password"
                required={true}
              />
              {passwordPattern.test(loginData?.confirm_password) &&
                loginData?.password &&
                loginData?.confirm_password.length >= 8 &&
                loginData?.password !== loginData?.confirm_password && (
                  <span className="text-sm text-errorColor mt-[-18px] mb-24p block">
                    Password Mismatch
                  </span>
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
              name="Sign Up"
              submitOnEnter={ValidateForm()}
              onClickFunc={() => onSubmit()}
              disabled
            />
            <p className="text-center mt-20p">
              <span>Already have an account -</span>
              <span className={`${tailwindClass.signup_signIn_link}`}>
                <Link to="/home"> Sign-In</Link>
              </span>
            </p>
          </div>
          <div className={`${tailwindClass.signup_footer} md:block`}>
            For problems related to login, please{" "}
            <a
              target="_blank"
              className="font-bold text-[#00aeef]"
              rel="noreferrer"
              href="http://portal-tickets.ondc.org/en/formbuilder/preview/2"
            >
              click here
            </a>{" "}
            to request support.
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyUser;
