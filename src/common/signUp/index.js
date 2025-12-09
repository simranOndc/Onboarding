import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { login } from "../../redux/login/loginSlice";
import { user } from "../../redux/userDetails/userSlice";
import { apiCallPost } from "../../utils/api";
import {
  emailPattern,
  INDIAN_CODE_LABEL,
  INDIAN_MOBILE_CODE,
  isEmpty,
  isValidMob,
  passwordPattern,
} from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import { setCookie } from "../CookieUtil";
import TextInput from "../FormsFields/TextInput/TextInput";
import ArrowRightAlt from "../icons/ArrowRightAlt";
import TickIcon from "../icons/TickIcon";
import InternationalMobile from "../InternationalMobile";
import SlickSlider from "../login/slider";
import MailTo from "../mailTo";
import OtpInputs from "../otpInput/OtpInput";
import CommonPopup from "../popup";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const SignUp = () => {
  const initialLoginData = {
    //  initial details for login fields
    name: "",
    first_name: "",
    last_name: "",
    password: "",
    mobile: "",
    mail: "",
    confirm_password: "",
  };
  const isLogin = useSelector((state) => state?.isLogin?.isLogin); //  check if user is logged in
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // get user details

  const navigate = useNavigate(); // navigate to different routes
  const dispatch = useDispatch(); // dispatch actions
  const [emailClickNone, setEmailClickNone] = useState(false);
  const [mobClickNone, setMobClickNone] = useState(false);
  const [loginData, setLoginData] = useState(initialLoginData); // initial details for login fields
  const [mobileOtpValue, setMobileOtpValue] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]); // mobile otp value
  const [mailValue, setMailValue] = useState(["", "", "", "", "", ""]); //  email otp value
  const [vefData, setVefData] = useState({
    mobileBtn: false,
    mobileOTPshow: false,
    mobileVerified: false,
    mobileOTPerror: false,
    emailBtn: false,
    emailOTPshow: false,
    emailVerified: false,
    emailOTPerror: false,
    otp: "",
  }); // verification data
  const [isCaptchError, setIsCaptchError] = useState(true); //  check if captcha is valid
  const [resetCaptcha, setResetCaptcha] = useState(true); // reset captcha
  const [renderCaptcha, setRenderCaptcha] = useState(true); // render captcha

  const [googleSsoAlert, setGoogleSsoAlert] = useState(""); // google sso alert
  const [showAlert, setShowAlert] = useState(false); // show alert
  const [countryCode, setCountryCode] = useState({
    label: `${INDIAN_CODE_LABEL} ${INDIAN_MOBILE_CODE}`,
    value: INDIAN_MOBILE_CODE,
  });

  useEffect(() => {
    if (countryCode?.value != INDIAN_MOBILE_CODE) {
      const tempData = { ...vefData };
      tempData.mobileVerified = true;
      setVefData(tempData);
    }
  }, [countryCode]);

  useEffect(() => {
    // check if mobile otp value is greater than 5
    let _mobileOtpValue = mobileOtpValue.join("");
    if (_mobileOtpValue.length > 5) {
      verifyMobileOTP();
    }
  }, [mobileOtpValue]);

  // check if email otp value is greater than 5
  useEffect(() => {
    let _mailValue = mailValue.join("");
    if (_mailValue.length > 5) {
      verifyMailOTP();
    }
  }, [mailValue]);

  // check if user is logged in and redirect to respective routes
  useEffect(() => {
    if (isLogin && !userData.is_admin) {
      navigate("/home");
    }
    if (isLogin && userData.is_admin) {
      navigate("/admin");
    }
  }, []);

  // if google user info is saved in webstorage, autofill the form
  const googleSsoMessage = localStorage.getItem("googleSsoMessage");
  if (googleSsoMessage) {
    setShowAlert(true);
    setGoogleSsoAlert(googleSsoMessage);
    localStorage.removeItem("googleSsoMessage");
  }

  // check if mobile otp is valid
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

  // handle user input for login fields
  const verifyMailOTP = async () => {
    let temp = mailValue.join("");
    const payload = {
      email: loginData?.mail,
      otp: temp,
    };
    const data = await apiCallPost(
      URLS.POST_VERIFY_EMAIL_OTP,
      payload,
      false,
      false
    );
    if (data?.status === 200 && data?.data?.status === "success") {
      setVefData({
        ...vefData,
        emailOTPshow: false,
        emailVerified: true,
        emailOTPerror: false,
      });
    } else {
      setVefData({ ...vefData, emailOTPerror: true });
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

  // handle user input for login fields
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
    if (name === "mail") {
      tempData.emailOTPshow = false;
      tempData.emailVerified = false;
      tempData.emailOTPerror = false;
    }

    handleVerificationButton(name, value, tempData); // handle verification button
  };

  // handle verification button
  const handleVerificationButton = (name, value, tempData) => {
    if (name === "mobile" && !tempData.mobileVerified) {
      setVefData({ ...tempData, mobileBtn: isValidMob(value) });
    } else if (name === "mail" && !tempData.emailVerified) {
      setVefData({
        ...tempData,
        emailBtn: emailPattern.test(value),
      });
    }
  };

  // show mobile otp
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

  // show email otp
  const showEmailOTP = async () => {
    setEmailClickNone(true);
    const payload = {
      email: loginData.mail,
    };
    const response = await apiCallPost(
      URLS.POST_SEND_EMAIL_OTP,
      payload,
      false,
      false
    );

    if (response?.status === 200 && response?.data?.status === "success") {
      setEmailClickNone(false);
      setVefData({
        ...vefData,
        emailOTPshow: true,
        emailOTPerror: false,
      });
    } else {
      setEmailClickNone(false);
    }
  };

  // check for errors in form fields
  const checkErrors = () => {
    let localErr = false;
    if (
      !loginData?.first_name ||
      !loginData?.last_name ||
      isEmpty(loginData?.mobile) ||
      !emailPattern.test(loginData?.mail) ||
      !loginData?.password ||
      !passwordPattern.test(loginData?.password) ||
      !loginData?.confirm_password ||
      loginData?.password !== loginData?.confirm_password
    ) {
      localErr = true;
    }
    if (
      countryCode?.value === INDIAN_MOBILE_CODE &&
      !isValidMob(loginData?.mobile)
    ) {
      localErr = true;
    }
    if (
      countryCode?.value === INDIAN_MOBILE_CODE &&
      isValidMob(loginData?.mobile) &&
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
    if (emailPattern.test(loginData?.mail) && !vefData.emailVerified) {
      localErr = true;
      swal({
        text: "Please verify email",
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

  // handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    if (!Err) {
      let payload = {
        first_name: loginData?.first_name.trim(),
        last_name: loginData?.last_name.trim(),
        mobile: loginData?.mobile,
        email: loginData?.mail?.toLowerCase(),
        password: loginData?.password?.trim(),
        confirm_password: loginData?.confirm_password,
        mobile_country_code: String(countryCode?.value),
      };
      const data = await apiCallPost(URLS.POST_SIGNUP, payload, false);
      if (data?.data?.data?.token) {
        setCookie(
          "token",
          data?.data?.data?.token,
          +data?.data?.data?.token_valid_hours
        ); // set token in cookie
        setCookie(
          "token_expire",
          moment().add(+data?.data?.data?.token_valid_hours, "hours"),
          +data?.data?.data?.token_valid_hours
        );
        dispatch(user({ ...data?.data?.data?.user })); // dispatch user details
        setLoginData(initialLoginData); // set initial login data
        dispatch(login()); // dispatch login
        navigate(data?.data?.data?.redirect_to); // navigate to respective route
      }
    } else {
      changeCaptcha(); // change captcha
    }
  };

  // validate form fields
  const ValidateForm = () => {
    let isValid = true;
    if (
      !loginData?.first_name ||
      !loginData?.last_name ||
      // !isValidMob(loginData?.mobile) ||
      isEmpty(loginData?.mobile) ||
      !emailPattern.test(loginData?.mail) ||
      !loginData?.password ||
      !passwordPattern.test(loginData?.password) ||
      !loginData?.confirm_password ||
      loginData?.password !== loginData?.confirm_password ||
      isCaptchError
    ) {
      isValid = false;
    }
    if (
      countryCode?.value == INDIAN_MOBILE_CODE &&
      !isValidMob(loginData?.mobile)
    ) {
      isValid = false;
    }
    return isValid;
  };

  // change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };

  return (
    <div className="container-fluid">
      <div className={`${tailwindClass.signup_wrapper}`}>
        <div className={`${tailwindClass.signup_left}`}>
          <SlickSlider />
          <div className={`${tailwindClass.signup_footer} hidden`}>
            If you have any query contact us at{" "}
            <MailTo mail="team@ondc.org" label="team@ondc.org" />
          </div>
        </div>
        <div className={`${tailwindClass.signup_right}`}>
          <div className={`${tailwindClass.signup_rightInner}`}>
            <div className="text-center mb-20p md:mb-40p">
              <img
                src="/img/ondc-logo-blue.svg"
                className="block mb-20p md:mb-0 md:hidden m-auto"
                alt=""
              />
              <div className={`${tailwindClass.signup_heading}`}>Sign-Up</div>
              <p className="text-base">
                Please fill the below details to sign-up
              </p>
            </div>
            <div className="form_row relative">
              <TextInput
                className=""
                label="First Name "
                name="first_name"
                validationType="name"
                value={loginData?.first_name}
                onChange={(e) => {
                  handleLogin(e);
                }}
                errorMessage="Please enter valid first name"
                required={true}
              />
            </div>
            <div className="form_row relative">
              <TextInput
                className=""
                label="Last Name "
                name="last_name"
                validationType="name"
                value={loginData?.last_name}
                onChange={(e) => {
                  handleLogin(e);
                }}
                errorMessage="Please enter valid last name"
                required={true}
              />
            </div>
            <div className="form_row relative pr-">
              <TextInput
                label="Email Address "
                name="mail"
                validationType="email"
                value={loginData?.mail}
                onChange={(e) => {
                  if (e.target.value.slice(0, 1) != "-") handleLogin(e);
                }}
                errorMessage="Please enter valid mail"
                className="padding-right-9"
                required={true}
              />

              {vefData.emailBtn ? (
                <div
                  className={`${tailwindClass.signup_otp} ${
                    emailClickNone && "pointer-events-none"
                  }`}
                  onClick={() => {
                    if (!vefData.emailOTPshow && !vefData.emailVerified) {
                      showEmailOTP();
                    }
                  }}
                >
                  {vefData?.emailVerified ? (
                    <span className="flex gap-4p h-20p">
                      Verified{" "}
                      <span className={`${tailwindClass.signup_otp_span}`}>
                        <TickIcon />
                      </span>
                    </span>
                  ) : vefData.emailOTPshow ? (
                    <span>OTP Sent</span>
                  ) : (
                    emailPattern.test(loginData?.mail) && (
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
                    )
                  )}
                </div>
              ) : (
                ""
              )}
              {vefData.emailOTPshow ? (
                <OtpInputs
                  otp="emailOtp"
                  setMailValue={setMailValue}
                  resendOTP={showEmailOTP}
                  className={vefData.emailOTPerror ? "ondc-error" : ""}
                />
              ) : (
                ""
              )}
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
          <div
            className={`${tailwindClass.signup_footer} md:block mb-auto !justify-self-start`}
          >
            For problems related to login, please{" "}
            <a
              className="font-bold text-[#00aeef]"
              target="_blank"
              rel="noreferrer"
              href=" http://portal-tickets.ondc.org/en/formbuilder/preview/2"
            >
              click here
            </a>{" "}
            to request support.
          </div>
        </div>
      </div>
      {showAlert && (
        <CommonPopup
          setShowInfo={() => setShowAlert(false)}
          title="Alert"
          description={googleSsoAlert}
          btnOne="Close"
          submitBtn={true}
        />
      )}
    </div>
  );
};

export default SignUp;
