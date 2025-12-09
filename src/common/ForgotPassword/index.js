import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiCallPost } from "../../utils/api";
import { isEmpty, passwordPattern } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import TextInput from "../FormsFields/TextInput/TextInput";
import { ToastSucessMsg } from "../ToastMessages";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const ForgotPassword = () => {
  // State variables for managing form data and error handling
  const initialLoginData = {
    password: "",
    confirm_password: "",
  };
  // initial details for password fields
  const navigate = useNavigate();
  let { id } = useParams();
  const [loginData, setLoginData] = useState(initialLoginData);
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [renderCaptcha, setRenderCaptcha] = useState(true);
  const [error, setError] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Function to check for errors in form fields
  useEffect(() => {
    const isLinkExpired = async () => {
      const payload = {
        reset_code: id,
      };
      await apiCallPost(URLS.FORGOT_PASSWORD_VERIFY_CODE, payload, true).then(
        // API call to verify reset code
        (data) => {
          if (data?.response?.data?.status === "error") {
            navigate("/login");
          }
        }
      );
    };
    isLinkExpired();
  }, [id]);

  // Function to handle user input for login fields
  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setLoginData((prv) => {
      return { ...prv, [name]: value.trim() };
    });
  };

  // Function to check for errors in form fields
  const checkErrors = () => {
    let localErr = true;
    if (
      !loginData?.password ||
      !loginData?.confirm_password ||
      loginData?.password !== loginData?.confirm_password
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };
  // Function to check for errors in form fields
  const formValid = () => {
    let password = loginData?.password.trim();
    let isValid;
    if (
      isEmpty(password) ||
      isCaptchError ||
      !loginData?.confirm_password ||
      password !== loginData?.confirm_password
    ) {
      isValid = false;
    } else {
      isValid = true;
    }
    return isValid;
  };

  useEffect(() => {
    // Function to check for errors in form fields
    formValid();
  }, [loginData]);

  // Function to redirect user to login page
  const redirect = (data) => {
    setIsSuccess(true);
    setShowMsg(data?.data?.data?.message);
    setLoginData(initialLoginData);
    setError(false);
    setTimeout(() => {
      navigate(data?.data?.data?.redirect_to || "/login");
    }, 4000);
  };

  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    if (!Err) {
      let payload = {
        reset_code: id,
        new_password: loginData?.password,
        confirm_password: loginData?.confirm_password,
      };
      const data = await apiCallPost(URLS.POST_RESET_PASSWORD, payload, true);
      if (data?.data?.status === "success") {
        redirect(data);
      } else {
        changeCaptcha();
        navigate(data?.response?.data?.error?.redirect_to || "/login");
      }
    } else {
      setError(true);
    }
  };
  // Function to change captcha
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
          <img src="/img/ondc-logo-blue.svg" alt="" />
          <div className="mt-4 mb-2">
            <img src="../img/sign-In-image.svg" alt="" />
          </div>
          <h3 className={`${tailwindClass.signup_joinNetwork}`}>
            Join the ONDC Network
          </h3>
          <p className="w-8/12 m-auto">
            {`The open interoperable ecosystem of ONDC reimagines digital commerce
            and enables platform - agnostic transactions between sellers and
            buyers.`}
          </p>
        </div>
        <div className={`${tailwindClass.signup_right}`}>
          <div className={`${tailwindClass.signup_rightInner}`}>
            <div className="text-center mb-40p">
              <div className={`${tailwindClass.signup_heading}`}>
                Forgot Password
              </div>
              <p className="text-base">Reset your password below.</p>
            </div>
            <div className="form_row relative">
              <TextInput
                type="password"
                label="New Password"
                name="password"
                validationType="password"
                value={loginData?.password}
                onChange={(e) => {
                  if (e.target.value.length <= 15) {
                    handleLogin(e);
                  }
                }}
                error={error}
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
                type="password"
                label="Confirm New Password"
                name="confirm_password"
                validationType="password"
                value={loginData?.confirm_password}
                onChange={(e) => {
                  if (e.target.value.length <= 15) {
                    handleLogin(e);
                  }
                }}
                error={error}
                errorMessage="Please enter valid input"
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
                !formValid() && "disable"
              }`}
              name="Submit"
              onClickFunc={() => onSubmit()}
            />
          </div>
          <div className={`${tailwindClass.signup_footer}`}>
            For problems related to login, please&nbsp;{" "}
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
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </div>
  );
};

export default ForgotPassword;
