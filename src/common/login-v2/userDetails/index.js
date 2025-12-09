import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { login } from "../../../redux/login/loginSlice";
import { user } from "../../../redux/userDetails/userSlice";
import { apiCallPost } from "../../../utils/api";
import {
  emailPattern,
  INDIAN_CODE_LABEL,
  INDIAN_MOBILE_CODE,
  isValidMob,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CanvasCaptcha from "../../Captcha";
import { setCookie } from "../../CookieUtil";
import SubmitBtn from "../../submitBtn";
import {
  INITIAL_LOGIN_DATA,
  INITIAL_VERIFY_DATA,
  makePayload,
  OTP_BOX,
  validateData,
} from "../constaint";
import { tailwindClasses } from "../tailwindClasses";
import UserForm from "./userForm";
import { resetSignUpDetails } from "../../../redux/signUpDetails/signUpDetailsSlice";

const UserDetails = ({ className, decreaseStep, signUpDetails }) => {
  const { loginContainer, getStartedBtn } = tailwindClasses;

  const isLogin = useSelector((state) => state?.isLogin?.isLogin); //  check if user is logged in
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // get user details

  const navigate = useNavigate(); // navigate to different routes
  const dispatch = useDispatch(); // dispatch actions
  const [emailClickNone, setEmailClickNone] = useState(false);
  const [mobClickNone, setMobClickNone] = useState(false);
  const [loginData, setLoginData] = useState(INITIAL_LOGIN_DATA); // initial details for login fields
  const [mobileOtpValue, setMobileOtpValue] = useState(OTP_BOX); // mobile otp value
  const [mailValue, setMailValue] = useState(OTP_BOX); //  email otp value
  const [vefData, setVefData] = useState(INITIAL_VERIFY_DATA); // verification data
  const [isCaptchError, setIsCaptchError] = useState(true); //  check if captcha is valid
  const [resetCaptcha, setResetCaptcha] = useState(true); // reset captcha
  const [renderCaptcha, setRenderCaptcha] = useState(true); // render captcha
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

  // validate form fields
  const ValidateForm = () => {
    let isValid = true;
    isValid = validateData(loginData, isCaptchError);
    if (
      countryCode?.value == INDIAN_MOBILE_CODE &&
      !isValidMob(loginData?.mobile)
    ) {
      isValid = false;
    }
    if (
      (countryCode?.value == INDIAN_MOBILE_CODE && !vefData.mobileVerified) ||
      !vefData.emailVerified
    ) {
      isValid = false;
    }
    return isValid;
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

  // handle form submission change it after all screen completed
  const onSubmit = async () => {
    setResetCaptcha(!resetCaptcha);

    let payload = makePayload({
      ...signUpDetails,
      user_details: loginData,
      country_code: countryCode.value,
    });
    const data = await apiCallPost(URLS.SIGNUP_AUTH, payload, false);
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
      dispatch(resetSignUpDetails()); // reset sign up details
      dispatch(user({ ...data?.data?.data?.user })); // dispatch user details
      setLoginData(INITIAL_LOGIN_DATA); // set initial login data
      dispatch(login()); // dispatch login
      apiCallPost(URLS.POST_WECOME_SCREEN, {});
      navigate(data?.data?.data?.redirect_to); // navigate to respective route
    } else {
      changeCaptcha();
    }
  };

  // change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };

  return (
    <div className={`${className} ${loginContainer}`}>
      <div className="title pt-[32px] text-[24px] font-semibold text-[#1F2937] mb-[24px]">
        Now, let&#39;s create your user profile
      </div>

      <UserForm
        emailClickNone={emailClickNone}
        mobClickNone={mobClickNone}
        setMobileOtpValue={setMobileOtpValue}
        setMailValue={setMailValue}
        setCountryCode={setCountryCode}
        loginData={loginData}
        handleLogin={handleLogin}
        vefData={vefData}
        showMobileOTP={showMobileOTP}
        showEmailOTP={showEmailOTP}
        countryCode={countryCode}
        setLoginData={setLoginData}
      />

      {renderCaptcha ? (
        <CanvasCaptcha
          setIsCaptchError={setIsCaptchError}
          className={"mt-[24px]"}
          resetCaptcha={resetCaptcha}
        />
      ) : (
        ""
      )}
      <div className="flex justify-center items-center  sticky bottom-0 bg-[#fff] left-[0] right-[0] ml-[-12px] mr-[-12px] md:ml-[-42px] md:mr-[-42px] pt-[24px] pb-[24px] border-t border-[#0000000f] z-[10]">
        <div className="flex flex-wrap w-[calc(100%-88px)] justify-between">
          <SubmitBtn
            name="Previous"
            type="button"
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
            className={`mr-[24px] w-full !max-w-[100%]  ${getStartedBtn}`}
            onClickFunc={decreaseStep}
            submitOnEnter={false}
          />
          <SubmitBtn
            name="Continue"
            type="button"
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
            className={`w-full !max-w-[100%]  ${getStartedBtn} ${
              !ValidateForm() && "disable"
            }`}
            onClickFunc={onSubmit}
            submitOnEnter={false}
            disabled={false}
          />
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
