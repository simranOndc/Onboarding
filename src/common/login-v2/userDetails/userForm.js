import { useEffect } from "react";
import {
  emailPattern,
  INDIAN_MOBILE_CODE,
  passwordPattern,
} from "../../../utils/common";
import RadioboxInput from "../../FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../FormsFields/TextInput/TextInput";
import ArrowRightAlt from "../../icons/ArrowRightAlt";
import TickIcon from "../../icons/TickIcon";
import InternationalMobile from "../../InternationalMobile";
import OtpInputs from "../../otpInput/OtpInput";
import { tailwindClasses } from "../tailwindClasses";

const UserForm = ({
  emailClickNone,
  mobClickNone,
  setMobileOtpValue,
  setMailValue,
  setCountryCode,
  loginData,
  handleLogin,
  vefData,
  showMobileOTP,
  showEmailOTP,
  countryCode,
  setLoginData,
}) => {
  const { fieldWrap, signup_otp, signup_otp_span, fields } = tailwindClasses;

  useEffect(() => {
    let _loginData = { ...loginData };
    if (_loginData?.use_same_user) {
      _loginData.admin_first_name = _loginData?.first_name || "";
      _loginData.admin_last_name = _loginData?.last_name || "";
      _loginData.admin_email = _loginData?.mail || "";
      _loginData.admin_mobile = _loginData?.mobile || "";
    } else {
      _loginData.admin_first_name = "";
      _loginData.admin_last_name = "";
      _loginData.admin_email = "";
      _loginData.admin_mobile = "";
    }
    setLoginData(_loginData);
  }, [
    loginData?.use_same_user,
    loginData?.first_name,
    loginData?.last_name,
    loginData?.mail,
    loginData?.mobile,
  ]);

  return (
    <>
      <div className={fieldWrap}>
        <div className={`mr-[2%] ${fields}`}>
          <TextInput
            className=""
            label="Given Name"
            name="first_name"
            validationType="name"
            value={loginData?.first_name}
            onChange={(e) => {
              handleLogin(e);
            }}
            errorMessage="Please enter valid given name"
            required={true}
          />
        </div>
        <div className={`${fields}`}>
          <TextInput
            className=""
            label="Last Name"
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
      </div>
      <div className={fieldWrap}>
        <div className={`relative mr-[2%] ${fields}`}>
          <TextInput
            label="Email Address"
            name="mail"
            validationType="email"
            value={loginData?.mail}
            onChange={(e) => {
              if (e.target.value.slice(0, 1) != "-") handleLogin(e);
            }}
            errorMessage="Please enter valid email address"
            className="padding-right-9"
            required={true}
          />

          {vefData.emailBtn ? (
            <div
              className={`stepsText absolute right-[7px] lg:right-12p top-[14px] lg:top-12p text-[11px] md:text-xs lg:text-sm z-10 text-[#317021] false ${signup_otp} ${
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
                  <span className={`${signup_otp_span}`}>
                    <TickIcon />
                  </span>
                </span>
              ) : vefData.emailOTPshow ? (
                <span>OTP Sent</span>
              ) : (
                emailPattern.test(loginData?.mail) && (
                  <span className="cursor-pointer">
                    Get OTP to Verify{" "}
                    <span className={`${signup_otp_span}`}>
                      <ArrowRightAlt color={"#317021"} width={15} height={14} />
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
        <div className={`relative ${fields}`}>
          <InternationalMobile
            loginData={loginData}
            handleLogin={handleLogin}
            countryCode={countryCode}
            setCountryCode={setCountryCode}
          />
          {countryCode.value == INDIAN_MOBILE_CODE && vefData.mobileBtn ? (
            <div
              className={`${signup_otp} ${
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
                  <span className={`${signup_otp_span}`}>
                    <TickIcon />
                  </span>
                </span>
              ) : vefData?.mobileOTPshow ? (
                <span>OTP Sent</span>
              ) : (
                <span className="cursor-pointer">
                  Get OTP to Verify{" "}
                  <span className={`${signup_otp_span}`}>
                    <ArrowRightAlt color={"#317021"} width={15} height={14} />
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
      </div>
      <div className={fieldWrap}>
        <div className={`relative mr-[2%] ${fields}`}>
          <TextInput
            className=""
            type="password"
            label="Password"
            name="password"
            validationType="password"
            value={loginData?.password?.trim()}
            onChange={(e) => {
              if (e.target.value.length <= 15) {
                handleLogin(e);
              }
            }}
            errorMessage={
              !passwordPattern.test(loginData?.password) && loginData.password
                ? "Password must be at least 8 characters and contain a mix of lowercase, uppercase, numbers, and special characters"
                : "Please enter valid password"
            }
            required={true}
          />
          <div className="ondc-pwd-info mb-24p">
            <ul className="list-disc text-sm pl-15p">
              <li>Between 8-15 characters without spacing</li>
              <li>
                Contains a combination of uppercase letters, lowercase letters,
                numbers, and special characters
              </li>
            </ul>
          </div>
        </div>
        <div className={`relative ${fields}`}>
          <TextInput
            className=""
            type="password"
            label="Confirm Password"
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
        <div
          className={`${fieldWrap} text-[14px] font-bold mb-[24px] flex-[0_0_100%] w-[100%] flex justify-between flex-wrap`}
        >
          <RadioboxInput
            name={`Editable`}
            value="1"
            label="Add this user as 'Administrator' for your organisation"
            id={`EditableYes`}
            checked={loginData?.use_same_user}
            onChange={() => {
              setLoginData((prv) => {
                return { ...prv, use_same_user: true };
              });
            }}
          />
          <div
            className={`${
              !loginData?.use_same_user && "disable"
            } text-[#00AEEF] text-[14px] cursor-pointer font-semibold`}
            onClick={() =>
              setLoginData((prv) => {
                return { ...prv, use_same_user: false };
              })
            }
          >
            Add a different user as administrator
          </div>
        </div>
      </div>
      {!loginData?.use_same_user ? (
        <>
          <div className={fieldWrap}>
            <div className={`mr-[2%] ${fields}`}>
              <TextInput
                className=""
                label="Given Name"
                name="admin_first_name"
                validationType="name"
                value={loginData?.admin_first_name}
                onChange={(e) => {
                  handleLogin(e);
                }}
                errorMessage="Please enter valid given name"
                required={true}
              />
            </div>
            <div className={`${fields}`}>
              <TextInput
                className=""
                label="Last Name"
                name="admin_last_name"
                validationType="name"
                value={loginData?.admin_last_name}
                onChange={(e) => {
                  handleLogin(e);
                }}
                errorMessage="Please enter valid last name"
                required={true}
              />
            </div>
          </div>
          <div className={fieldWrap}>
            <div className={`mr-[2%] ${fields}`}>
              <TextInput
                className=""
                label="Email"
                name="admin_email"
                validationType="email"
                value={loginData?.admin_email}
                onChange={(e) => {
                  handleLogin(e);
                }}
                errorMessage="Please enter valid email"
                required={true}
              />
            </div>
            <div className={`${fields}`}>
              <TextInput
                className=""
                label="Mobile Number"
                name="admin_mobile"
                validationType="mobile"
                value={loginData?.admin_mobile || ""}
                onChange={(e) => {
                  handleLogin(e);
                }}
                errorMessage="Please enter valid mobile number"
                required={true}
              />
            </div>
          </div>
        </>
      ) : (
        ""
      )}
      <div className="text-[#374151] text-[14px] italic">
        Note: Don&#39;t worry you can add more users or administrators later.
      </div>
    </>
  );
};

export default UserForm;
