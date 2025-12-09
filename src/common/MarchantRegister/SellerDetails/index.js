import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { apiCallPost } from "../../../utils/api";
import {
  emailPattern,
  INDIAN_MOBILE_CODE,
  isEmpty,
  isValidMob,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CanvasCaptcha from "../../Captcha";
import CheckboxInput from "../../FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../FormsFields/DropdownInput";
import NestedDropdownInput from "../../FormsFields/NestedDropdownInput";
import TextInput from "../../FormsFields/TextInput/TextInput";
import ArrowRightAlt from "../../icons/ArrowRightAlt";
import TickIcon from "../../icons/TickIcon";
import SlickSlider from "../../login/slider";
import MailTo from "../../mailTo";
import OtpInputs from "../../otpInput/OtpInput";
import SubmitBtn from "../../submitBtn";
import { tailwindClass } from "../tailwindClasses";

const SellerDetails = () => {
  //  State variables for managing form data and error handling
  const initialSellerDetails = {
    first_name: "",
    last_name: "",
    mobile: "",
    mail: "",
    organization_name: "",
    is_pan_state_city: false,
    domain_sell: [],
    states: [],
    cities: [],
    type_seller: "",
    is_details: false,
  };
  // State variables for managing form data and error handling
  const navigate = useNavigate();
  const [mobClickNone, setMobClickNone] = useState(false);
  const [sellerDetails, setSellerDetails] = useState(initialSellerDetails);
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
  const [isContinue, setIsContinue] = useState(false);
  const [merchantMeta, setMerchantMeta] = useState("");

  // Function to change captcha
  useEffect(() => {
    let _mobileOtpValue = mobileOtpValue.join("");
    if (_mobileOtpValue.length > 5) {
      verifyMobileOTP();
    }
  }, [mobileOtpValue]);

  // Function to change captcha
  useEffect(() => {
    if (isContinue) {
      getMetaData();
    }
  }, [isContinue, sellerDetails?.states]);

  // Function to fetch metadata
  const getMetaData = async () => {
    let payload = { states: optionRenderer(sellerDetails?.states) };
    const data = await apiCallPost(URLS.MERCHANT_META, payload, false, false);
    if (data?.status === 200 && data?.data?.status === "success") {
      setMerchantMeta(data?.data?.data);
    }
  };

  // Function to render options
  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt.forEach((data) => {
      if (data) {
        optionArray.push(data.value);
      }
    });
    return optionArray;
  };

  // Function to handle user input for mobile field
  const handleChange = (name, value) => {
    setSellerDetails((prev) => {
      return { ...prev, [name]: value };
    });
    if (name === "is_pan_state_city") {
      setSellerDetails((prev) => {
        return { ...prev, ["states"]: [], ["cities"]: [] };
      });
    }
    if (name === "states") {
      setSellerDetails((prev) => {
        return { ...prev, ["cities"]: [] };
      });
    }
    let tempData = { ...vefData };
    if (name === "mobile") {
      tempData.mobileOTPshow = false;
      tempData.mobileVerified = false;
      tempData.mobileOTPerror = false;
    }

    handleVerificationButton(name, value, tempData); // Function to handle verification button
  };

  // Function to handle verification button
  const verifyMobileOTP = async () => {
    let temp = mobileOtpValue.join("");
    const payload = {
      mobile: sellerDetails?.mobile,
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
    setMobClickNone(true);
    const payload = {
      mobile: sellerDetails.mobile,
    };
    const response = await apiCallPost(
      URLS.MERCHANT_SENT_MOBILE_OTP,
      payload,
      false,
      false
    );

    if (response?.status === 200 && response?.data?.status === "success") {
      // Handling response from API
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
  // Function to handle form submission
  const ValidateForm = () => {
    let localErr;
    if (
      !sellerDetails?.first_name ||
      !sellerDetails?.last_name ||
      !isValidMob(sellerDetails?.mobile) ||
      isCaptchError ||
      (sellerDetails?.mail?.trim() && !emailPattern.test(sellerDetails?.mail))
    ) {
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
  const checkErrors = () => {
    let localErr;
    if (
      !sellerDetails?.first_name ||
      !sellerDetails?.last_name ||
      !isValidMob(sellerDetails?.mobile) ||
      !sellerDetails?.organization_name ||
      isEmpty(sellerDetails?.domain_sell) ||
      !sellerDetails?.type_seller ||
      !sellerDetails?.is_details ||
      (sellerDetails?.mail?.trim() && !emailPattern.test(sellerDetails?.mail))
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };
  // Function to handle form submission
  const continueSubmit = () => {
    if (isValidMob(sellerDetails?.mobile) && !vefData.mobileVerified) {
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
      setIsContinue(true);
    }
  };
  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    if (!Err) {
      let payload = {
        first_name: sellerDetails?.first_name?.trim(),
        last_name: sellerDetails?.last_name?.trim(),
        email: sellerDetails?.mail?.trim() || "",
        mobile_country_code: String(INDIAN_MOBILE_CODE),
        mobile: sellerDetails?.mobile,
        organisation_name: sellerDetails?.organization_name,
        categories: sellerDetails?.domain_sell,
        is_pan: sellerDetails?.is_pan_state_city ? 1 : 0,
        states: optionRenderer(sellerDetails?.states),
        cities: optionRenderer(sellerDetails?.cities),
        seller_type: sellerDetails?.type_seller?.value,
        is_confirmed: sellerDetails?.is_details ? 1 : 0,
      };
      const data = await apiCallPost(
        URLS.MERCHANT_REGISTRATION,
        payload,
        false
      );
      if (data?.status === 200 && data?.data?.status === "success") {
        const reference_id = data?.data?.data?.dataValues?.merchant_user_id;
        navigate("/successful-merchant-registration", {
          state: reference_id,
        });
        setSellerDetails(initialSellerDetails);
        setIsContinue(false);
      }
    } else {
      changeCaptcha();
    }
  };

  return (
    <div className="container-fluid">
      <div
        className={`${
          isContinue
            ? tailwindClass.signup_wrapper
            : "flex flex-wrap h-screen md:pl-[50%] md:items-center"
        }`}
      >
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
              <div className={`${tailwindClass.signup_heading}`}>
                Register your Details
              </div>
              <p className="text-base">
                Please provide following details to help the right ONDC
                participants to contact you
              </p>
            </div>
            <div className="relative">
              <TextInput
                className=""
                label="First Name "
                name="first_name"
                validationType="name"
                value={sellerDetails?.first_name}
                onChange={(e) => handleChange("first_name", e.target.value)}
                errorMessage="Please enter valid first name"
                required={true}
              />
            </div>
            <div className="relative">
              <TextInput
                className=""
                label="Last Name "
                name="last_name"
                validationType="name"
                value={sellerDetails?.last_name}
                onChange={(e) => handleChange("last_name", e.target.value)}
                errorMessage="Please enter valid last name"
                required={true}
              />
            </div>
            <div className="relative mb-24p">
              <TextInput
                label="Email Address "
                name="mail"
                validationType=""
                value={sellerDetails?.mail?.trim()}
                onChange={(e) => {
                  if (e.target.value.slice(0, 1) != "-")
                    handleChange("mail", e.target.value);
                }}
                className="padding-right-9 mb-0"
                required={false}
              />
              {sellerDetails?.mail?.trim() &&
                !emailPattern.test(sellerDetails?.mail) && (
                  <span className="text-errorColor ondc-error-msg block">
                    Please enter valid Email
                  </span>
                )}
            </div>
            <div className="relative mobileField">
              <ul className="border border-colorGrey flex justify-between align-middle absolute left-0 mr-0 md:mr-12p py-[9px] px-8p lg:px-12p border-colorGrey/20 rounded min-w-[80px] lg:min-w-[92px]">
                <li className="flex justify-around items-center w-full pr-0 lg:pr-[12px]">
                  <span className="md:text-base text-colorDarkBlue font-bold text-xs">
                    IN
                  </span>
                  {INDIAN_MOBILE_CODE}
                  {/* <DropDownIcon /> */}
                </li>
              </ul>
              <TextInput
                type={"text"}
                label="Mobile Number "
                name="mobile"
                validationType="mobile"
                value={sellerDetails?.mobile}
                onChange={(e) => {
                  if (
                    e.target.value.length <= 10 &&
                    (/^\d+$/.test(e.target.value) || !e.target.value)
                  ) {
                    handleChange("mobile", e.target.value);
                  }
                }}
                errorMessage="Please enter valid mobile"
                disable={isContinue}
                className="padding-right-9 mobileNoInput !pl-[103px]"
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
            {renderCaptcha && !isContinue ? (
              <CanvasCaptcha
                setIsCaptchError={setIsCaptchError}
                className={"mt-[24px]"}
                resetCaptcha={resetCaptcha}
              />
            ) : (
              ""
            )}
            <div className={isContinue ? "" : "hidden"}>
              <div className="relative mb-24p">
                <TextInput
                  className="mb-0"
                  label="Organization Name"
                  name="organization_name"
                  validationType="name"
                  value={sellerDetails?.organization_name}
                  onChange={(e) =>
                    handleChange("organization_name", e.target.value)
                  }
                  errorMessage="Please enter valid Organization Name"
                  required={true}
                />
                <span className="text-[#60616180] text-[12px]">
                  For Example: Your shop Name, Brand Name
                </span>
              </div>
              <div className="relative">
                <NestedDropdownInput
                  value={sellerDetails?.domain_sell}
                  onChange={(e) => {
                    handleChange("domain_sell", e);
                  }}
                  options={merchantMeta?.categories || []}
                  placeholder={" "}
                  validateSelf={true}
                  required={true}
                  label="What do you Sell"
                  errorMessage="Please select Sell"
                />
              </div>
              <div className="mt-10p mb-20p">
                <CheckboxInput
                  className="flex text-base text-colorDarkGrey font-bold"
                  name="is_pan_state_city"
                  label="All States/Cities"
                  onChange={(e) =>
                    handleChange("is_pan_state_city", e.target.checked)
                  }
                  checked={sellerDetails?.is_pan_state_city}
                />
              </div>
              <div className="relative">
                <DropdownInput
                  title="Where are you located (State)"
                  value={sellerDetails?.states}
                  onChange={(e) => handleChange("states", e)}
                  options={merchantMeta?.states || []}
                  placeholder={" "}
                  validateSelf={false}
                  required={false}
                  label="Where are you located (State)"
                  isMulti={true}
                  chips={true}
                  errorMessage="Please select State"
                  isDisabled={sellerDetails?.is_pan_state_city}
                />
              </div>
              <div className="relative">
                <DropdownInput
                  title="Where are you located (City)"
                  value={sellerDetails?.cities}
                  onChange={(e) => handleChange("cities", e)}
                  options={merchantMeta?.cities || []}
                  placeholder={" "}
                  validateSelf={false}
                  required={false}
                  label="Where are you located (City)"
                  isMulti={true}
                  chips={true}
                  errorMessage="Please select City"
                  isDisabled={sellerDetails?.is_pan_state_city}
                />
              </div>
              <div className="relative">
                <DropdownInput
                  title="Type of Seller"
                  value={sellerDetails?.type_seller}
                  onChange={(e) => handleChange("type_seller", e)}
                  options={merchantMeta?.sellerType || []}
                  placeholder={" "}
                  validateSelf={true}
                  required={true}
                  label="Type of Seller"
                  isMulti={false}
                  chips={false}
                  errorMessage="Please select Type of Seller"
                />
              </div>
              <div className="my-10p">
                <CheckboxInput
                  className="flex text-base text-colorDarkGrey font-bold"
                  name="is_details"
                  label="I agree the details submitted will be used by network
                  participants to contact me."
                  value={sellerDetails?.is_details}
                  onChange={(e) => {
                    handleChange("is_details", e.target.checked);
                  }}
                  checked={sellerDetails?.is_details}
                />
              </div>
            </div>
            <SubmitBtn
              type="submit"
              className={`${tailwindClass.signup_submit_btn} ${
                isContinue
                  ? checkErrors() && "disable"
                  : !ValidateForm() && "disable"
              }`}
              name={isContinue ? "Register" : "Continue"}
              submitOnEnter={ValidateForm()}
              onClickFunc={isContinue ? onSubmit : continueSubmit}
            />
          </div>
          <div className={`${tailwindClass.signup_footer}`}>
            If you have any query, please{" "}
            <Link
              to="/guest-support-request"
              className="font-bold text-[#00aeef]"
            >
              click here
            </Link>
            &nbsp;to request support.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDetails;
