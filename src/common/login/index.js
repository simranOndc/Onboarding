import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../redux/login/loginSlice";
import { user } from "../../redux/userDetails/userSlice";
import { apiCallPost } from "../../utils/api";
import { checkValidation, decryptData, emailPattern } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import { getCookie, removeCookie, setCookie } from "../CookieUtil";
import CheckboxInput from "../FormsFields/CheckboxInput/CheckboxInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import GoogleIcon from "../icons/GoogleIcon";
import MailTo from "../mailTo";
import SubmitBtn from "../submitBtn";
import SlickSlider from "./slider";
import { tailwindClass } from "./tailwindClasses";

const Login = () => {
  // State variables for managing form data and error handling
  const access_credential = decryptData(getCookie("XYTRRF%$##*&YT"));
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const userData = useSelector((state) => state.userDetails.user);
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [isGoogleLogin, setIsGoogleLogin] = useState(false);
  const [googleEmail, setGoogleEmail] = useState();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // initial details for login fields
  const initialLoginData = {
    mail: access_credential?.email || "",
    password: access_credential?.password || "",
  };
  const [loginData, setLoginData] = useState(initialLoginData);
  const [isChecked, setIsChecked] = useState(
    access_credential?.isRemember || false
  );
  const [renderCaptcha, setRenderCaptcha] = useState(true);
  const [error, setError] = useState(false);

  // redirect user to dashboard if already logged in
  useEffect(() => {
    if (isLogin && !userData.is_admin) {
      navigate("/");
    }
    if (isLogin && userData.is_admin) {
      navigate("/admin");
    }

    // remove googlesignin user if exist
    localStorage.removeItem("googleUserInfo");
  }, []);

  // This function is only for QA environment
  useEffect(() => {
    if (process.env.REACT_APP_API_URL == "https://portal-qa-api.ondc.org") {
      if (loginData?.mail === process.env.REACT_APP_ESCAPE_CAPTCHA) {
        setIsCaptchError(false);
      }
      if (
        loginData?.mail != process.env.REACT_APP_ESCAPE_CAPTCHA &&
        (!isCaptchError || !loginData?.password)
      ) {
        setIsCaptchError(true);
      }
    }
  }, [loginData?.mail]);

  // check if user is logged in
  useEffect(() => {
    isGoogleLogin && onSubmit();
  }, [isGoogleLogin]);

  // Function to check for errors in form fields
  const checkErrors = () => {
    let localErr;
    if (!emailPattern.test(loginData?.mail) || !loginData?.password) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  // Function to handle user input for login fields
  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setLoginData((prv) => {
      return { ...prv, [name]: value };
    });
    setError(checkValidation(e?.target?.validationType, value));
  };

  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    if (!Err || isGoogleLogin) {
      let payload = {
        email: isGoogleLogin ? googleEmail : loginData?.mail?.toLowerCase(),
        password: isGoogleLogin ? "skipPassword" : loginData?.password,
        google_login: isGoogleLogin,
        remember_me: isChecked,
      };
      const data = await apiCallPost(URLS.POST_LOGIN, payload, true);
      if (data?.data?.data?.token) {
        dispatch(login());
        dispatch(user({ ...data?.data?.data?.user }));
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
        setCookie(
          "uv_desk_token",
          data?.data?.data?.uv_desk_token,
          +data?.data?.data?.token_valid_hours
        );
        rememberSetCookie();
        navigate(data?.data?.data?.redirect_to || "/");
      } else {
        changeCaptcha();
      }
    } else {
      setError(true);
    }
    // reset state
    setIsGoogleLogin(false);
  };

  // Function to remember user login details
  const rememberSetCookie = () => {
    if (isChecked) {
      setCookie(
        "XYTRRF%$##*&YT",
        {
          email: loginData?.mail?.toLowerCase(),
          password: loginData.password,
          isRemember: isChecked,
        },
        "id"
      );
    } else {
      removeCookie("XYTRRF%$##*&YT");
    }
  };

  // Function to change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };
  // Function to redirect user to forgot password page
  const forgotPassword = () => navigate("/forgot-page");

  // Function to validate form fields
  const validateButton = () => {
    return (
      emailPattern.test(loginData?.mail) &&
      loginData?.password &&
      !isCaptchError
    );
  };

  // opens consent popup on click of signin with google
  const [googleOauth, setGoogleOauth] = useState(null);
  const googleLogin = useGoogleLogin({
    onSuccess: (codeResponse) => setGoogleOauth(codeResponse),
    onError: (error) => console.log("Login Failed:", error),
  });

  // Runs after user select the google email id to singin
  useEffect(() => {
    // get user info from google api
    if (googleOauth) {
      axios
        .get(
          `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${googleOauth.access_token}`,
          {
            headers: {
              Authorization: `Bearer ${googleOauth.access_token}`,
              Accept: "application/json",
            },
          }
        )
        .then((res) => {
          const userInfo = res?.data;
          setGoogleEmail(userInfo?.email);
          let payload = {
            email: userInfo?.email,
          };

          // check if user exist with given gmail id
          apiCallPost(URLS.CHECK_EMAIL, payload, true).then((res) => {
            if (res?.data?.data?.isExists) {
              setIsGoogleLogin(true);
            } else {
              if (userInfo?.email?.indexOf("@ondc.org") > -1) {
                localStorage.setItem(
                  "googleSsoMessage",
                  "You are yet to be added to ONDC Participant portal by your organization. Please write to portal-support@ondc.org for further assistance."
                );
              } else {
                localStorage.setItem(
                  "googleSsoMessage",
                  "You are not registered on ONDC Portal, please complete the sign up process before proceeding."
                );
              }
              navigate("/sign-up");
            }
          });
        })
        .catch((err) => console.log(err));
    }
  }, [googleOauth]);

  return (
    <div className="container-fluid">
      <div className={`${tailwindClass.signin_wrapper}`}>
        <div className={`${tailwindClass.signin_left}`}>
          <SlickSlider />
          <div className={`${tailwindClass.signin_footer} hidden md:hidden'`}>
            If you have any query contact us at{" "}
            <MailTo mail="team@ondc.org" label="team@ondc.org" />
          </div>
        </div>
        <div className={`${tailwindClass.signin_right}`}>
          <div
            className={`${tailwindClass.signin_rightInner}`}
            autoComplete="off"
          >
            <div className="text-center mb-20p md:mb-40p">
              <img
                src="/img/ondc-logo-blue.svg"
                className="block mb-20p md:mb-0 md:hidden m-auto"
                alt=""
              />
              <div className={`${tailwindClass.signin_heading}`}>Sign In</div>
              <p className="text-base">
                Please fill the below details to sign-in
              </p>
            </div>
            <div className="form_row relative">
              <TextInput
                className=""
                label="Email Address "
                name="mail"
                type="text"
                validationType="email"
                value={loginData?.mail}
                onChange={(e) => {
                  if (e.target.value.slice(0, 1) != "-") handleLogin(e);
                }}
                error={error}
                errorMessage="Please enter valid Email"
                required={true}
              />
            </div>
            <div className="form_row relative">
              <TextInput
                className=""
                label="Password "
                name="password"
                type="password"
                validationType="text"
                value={loginData?.password}
                onChange={(e) => {
                  handleLogin(e);
                }}
                error={error}
                errorMessage="Invalid password"
                required={true}
              />
            </div>
            <div className={`${tailwindClass.signin_checkbox}`}>
              <CheckboxInput
                className="flex cursor-pointer text-sm form-check-input mb-0"
                name="rememberMe"
                label="Remember Me"
                checked={isChecked}
                onChange={() => {
                  setIsChecked(!isChecked);
                }}
              />
              <span
                className="text-sm cursor-pointer text-colorDarkBlue"
                onClick={forgotPassword}
              >
                Forgot Password
              </span>
              {renderCaptcha ? (
                <CanvasCaptcha
                  setIsCaptchError={setIsCaptchError}
                  className={"mt-[24px]"}
                  resetCaptcha={resetCaptcha}
                  userMail={loginData?.mail}
                />
              ) : (
                ""
              )}
            </div>
            <SubmitBtn
              type="submit"
              className={`${tailwindClass.signin_submit_btn} ${
                !validateButton() && "disable"
              }`}
              name="Sign In"
              submitOnEnter={validateButton()}
              onClickFunc={() => onSubmit()}
            />
            <div
              className="border border-solid border-colorDarkBlue p-12p text-center mt-20p cursor-pointer rounded-[4px] font-bold"
              onClick={googleLogin}
            >
              <span className="mr-5p">
                <GoogleIcon />
              </span>{" "}
              Sign in with Google
            </div>

            <p className="text-center mt-20p">
              <span>New to Portal -</span>
              <span className={`${tailwindClass.signin_signIn_link}`}>
                <Link to="/user-confirmation"> Sign-Up</Link>
              </span>
            </p>
          </div>
          <div className={`${tailwindClass.signin_footer} md:block`}>
            For problems related to login, please reach out to <br /> us at{" "}
            <MailTo
              mail="portal-support@ondc.org "
              label="portal-support@ondc.org "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
