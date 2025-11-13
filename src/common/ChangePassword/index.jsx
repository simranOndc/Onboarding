import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { logout } from "../../redux/login/loginSlice";
import { user } from "../../redux/userDetails/userSlice";
import { apiCallPost } from "../../utils/api";
import { checkValidation, passwordPattern } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import { removeCookie } from "../CookieUtil";
import TextInput from "../FormsFields/TextInput/TextInput";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const ChangePassword = () => {
  // State variables for managing form data and error handling
  const navigate = useNavigate();
  const dispatch = useDispatch();
// initial details for password fields
  const initialDetails = {
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  };
  const [passwordDetails, setPasswordDetails] = useState(initialDetails);
  const [error, setError] = useState(false);
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [renderCaptcha, setRenderCaptcha] = useState(true);
// Function to check for errors in form fields
  const checkErrors = () => {
    let localErr;
    if (
      !passwordDetails ||
      isCaptchError ||
      !passwordDetails.oldPassword ||
      !passwordDetails.newPassword ||
      !passwordPattern.test(passwordDetails.newPassword) ||
      !passwordDetails.confirmNewPassword ||
      passwordDetails.oldPassword === passwordDetails.newPassword
    ) {
      localErr = true;
    } else {
      localErr = false;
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
// Function to handle user input for login fields
  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setPasswordDetails((prv) => {
      return { ...prv, [name]: value.trim() };
    });
    setError(checkValidation(e?.target?.validationType, value));
  };
// Function to logout user
  const logoutFunc = async () => {
    removeCookie("token");
    dispatch(logout());
    dispatch(user({}));
    navigate("/login");
  };
// Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    changeCaptcha();
    if (!Err) {
      let payload = {
        old_password: passwordDetails.oldPassword,
        new_password: passwordDetails.newPassword,
        confirm_password: passwordDetails.confirmNewPassword,
      };
      const data = await apiCallPost(URLS.POST_CHANGE_PASSWORD, payload, true);
      if (data.status === 200 && data.data.data) {
        swal({
          text: data?.data?.data?.message,
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        });
        setError(false);
        setPasswordDetails(initialDetails);
        logoutFunc();
      }
    } else {
      setError(true);
    }
  };

  return (
    <div className="body-bg-gray pt-24p pb-2">
      <div className="container">
        <div className="rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full max-w-[488px] mx-auto">
          <div className="text-md mb-6p text-colorLightBlack font-bold">
            Change Password
          </div>
          <div className="text-sm mb-1 md:mb-2">
            Please fill the below details to change password
          </div>
          <div className="form_row relative">
            <TextInput
              className=""
              label="Current Password"
              name="oldPassword"
              type="password"
              validationType="password"
              value={passwordDetails.oldPassword}
              onChange={(e) => {
                if (e.target.value.length <= 15) {
                  handleLogin(e);
                }
              }}
              error={error}
              errorMessage="Please enter valid Old Password"
              required={true}
            />
          </div>
          <div className="form_row relative">
            <TextInput
              className=""
              label="New Password "
              name="newPassword"
              type="password"
              validationType="password"
              value={passwordDetails.newPassword}
              onChange={(e) => {
                if (e.target.value.length <= 15) {
                  handleLogin(e);
                }
              }}
              error={error}
              errorMessage={
                !passwordPattern.test(passwordDetails.newPassword) &&
                passwordDetails.newPassword
                  ? "Password must be at least 8 characters and contain a mix of lowercase, uppercase, numbers, and special characters"
                  : "Please enter valid New Password"
              }
              required={true}
            />
            {passwordDetails.oldPassword &&
              passwordDetails.newPassword &&
              passwordDetails.oldPassword === passwordDetails.newPassword && (
                <span className="text-sm text-errorColor mt-[-18px] mb-24p block">
                  New Password must differ from Current Password
                </span>
              )}
          </div>
          <div className="form_row relative">
            <TextInput
              className=""
              label="Confirm New Password "
              name="confirmNewPassword"
              type="password"
              validationType="password"
              value={passwordDetails.confirmNewPassword}
              onChange={(e) => {
                if (e.target.value.length <= 15) {
                  handleLogin(e);
                }
              }}
              error={error}
              errorMessage="Please enter valid Confirm New Password"
              required={true}
            />
            {passwordDetails.newPassword &&
              passwordDetails.confirmNewPassword &&
              passwordDetails.newPassword !==
                passwordDetails.confirmNewPassword && (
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
            className={`${tailwindClass.signin_submit_btn} ${
              (!passwordDetails ||
                isCaptchError ||
                !passwordDetails.oldPassword ||
                !passwordDetails.newPassword ||
                !passwordDetails.confirmNewPassword) &&
              "disable"
            }`}
            name="Change Password"
            onClickFunc={() => onSubmit()}
          />
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
