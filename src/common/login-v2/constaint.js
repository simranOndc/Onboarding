import moment from "moment";
import { emailPattern, isEmpty, passwordPattern } from "../../utils/common";

export const OTP_BOX = ["", "", "", "", "", ""];
export const INITIAL_VERIFY_DATA = {
  mobileBtn: false,
  mobileOTPshow: false,
  mobileVerified: false,
  mobileOTPerror: false,
  emailBtn: false,
  emailOTPshow: false,
  emailVerified: false,
  emailOTPerror: false,
  otp: "",
};

export const INITIAL_LOGIN_DATA = {
  //  initial details for login fields
  name: "",
  first_name: "",
  last_name: "",
  password: "",
  mobile: "",
  mail: "",
  confirm_password: "",
  use_same_user: true,
};

export const validateData = (loginData, isCaptchError) => {
  let returnValue = true;
  if (
    !loginData?.first_name ||
    !loginData?.last_name ||
    isEmpty(loginData?.mobile) ||
    !emailPattern.test(loginData?.mail) ||
    !loginData?.password ||
    !passwordPattern.test(loginData?.password) ||
    !loginData?.confirm_password ||
    loginData?.password !== loginData?.confirm_password ||
    isCaptchError
  ) {
    returnValue = false;
  }
  return returnValue;
};

export const makePayload = (signUpDetails) => {
  return {
    domain_role_details: {
      role_ids: [signUpDetails?.selected_role_id],
      category_id:
        [signUpDetails?.domain_data?.selectedCategory?.category_id] || [],
    },
    organisation_details: {
      organisation_name:
        signUpDetails?.organisation_details?.organisation_name || "",
      website_url: signUpDetails?.organisation_details?.website_url || "",
      year_of_incorporation:
        moment(
          signUpDetails?.organisation_details?.year_of_incorporation
        ).format("YYYY") || "",
      pan_number: signUpDetails?.organisation_details?.pan_number || "",
      tin_number: signUpDetails?.organisation_details?.tin_number
        ? signUpDetails?.organisation_details?.tin_number?.trim()
        : "",
      address: signUpDetails?.organisation_details?.address || "",
      city: signUpDetails?.organisation_details?.city || "",
      country_id: signUpDetails?.organisation_details?.country_id?.value || "",
      pin_code: signUpDetails?.organisation_details?.pin_code || "",
      state_id:
        signUpDetails?.organisation_details?.state_id?.value ||
        signUpDetails?.organisation_details?.state_id ||
        "",
      town: signUpDetails?.organisation_details?.town || "",
      how_you_find_us:
        signUpDetails?.organisation_details?.how_you_find_us?.value || "",
    },
    user_details: {
      first_name: signUpDetails?.user_details?.first_name || "",
      last_name: signUpDetails?.user_details?.last_name || "",
      mobile: signUpDetails?.user_details?.mobile || "",
      email: signUpDetails?.user_details?.mail?.toLowerCase() || "",
      password: signUpDetails?.user_details?.password || "",
      confirm_password: signUpDetails?.user_details?.confirm_password || "",
      mobile_country_code: signUpDetails?.country_code || "",
      use_same_user: signUpDetails?.user_details?.use_same_user || false,
      administrator_user: {
        admin_first_name: signUpDetails?.user_details?.admin_first_name || "",
        admin_last_name: signUpDetails?.user_details?.admin_last_name || "",
        admin_email: signUpDetails?.user_details?.admin_email || "",
        admin_mobile: signUpDetails?.user_details?.admin_mobile || "",
        admin_mobile_country_code:
          signUpDetails?.user_details?.admin_mobile_country_code || "91",
      },
    },
  };
};
