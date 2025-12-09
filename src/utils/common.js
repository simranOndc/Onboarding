import CryptoJS from "crypto-js";
import moment from "moment/moment";
import { getCookie } from "../common/CookieUtil";
import {
  BETA_PROD_NO_DATA_STATUS,
  CATALOGUE_REJECT,
  CATALOGUE_SCORE,
  CORE_LOG_VERIFICATION,
  IGM_LOG_VERIFICATION,
  PRAMAAN,
  PRE_PROD_NO_DATA,
  PRE_PROD_NO_DATA_STATUS,
  PRE_PROD_REGISTRY,
  PRE_PROD_SUBS_ID,
  PROD_NO_DATA,
  PROD_REGISTRY,
  PROD_SUBS_ID,
  RSF_LOG_VERIFICATION,
  STAG_REGISTRY,
  STAG_SUBS_ID,
} from "../dashboard/Admin/ManagePlanSet/ManageRequirement/constant";
import { globalClasses } from "../styles/statusStyled";
import { apiCallPost } from "./api";
import { removeCookie, setCookie } from "./cookies";
import { URLS } from "./endpoints";
import {
  selectedOrgName,
  selectOrg,
} from "../redux/selectOrganisation/selectOrganisationSlice";
import { selectedFilterSearch } from "../redux/filterSearchPayload/filterSearchSlice";
import { user } from "../redux/userDetails/userSlice";
import { store } from "../redux/store";
import { logout } from "../redux/login/loginSlice";

export const getAdminPermission = (item) => {
  console.log(item);
};

export function isEmpty(obj) {
  let isEmpty = false;
  const type = typeof obj;
  isEmpty = isEmpty || !obj;
  isEmpty = isEmpty || type === "undefined"; // if it is undefined
  isEmpty = isEmpty || obj === null; // if it is null
  isEmpty = isEmpty || (type === "string" && obj === ""); // if the string is empty
  isEmpty = isEmpty || obj === false || obj === 0; // if boolean value returns false
  isEmpty = isEmpty || (Array.isArray(obj) && obj.length === 0); // if array is empty
  isEmpty = isEmpty || (type === "object" && Object.keys(obj).length === 0); // if object is empty
  return isEmpty;
}

export const formatDate = (date) => {
  if (!date || date === null || date === "") {
    return "";
  }
  let d = new Date(date),
    month = "" + (d.getMonth() + 1),
    day = "" + d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  return [year, month, day].join("-");
};

export const formatDateMMDDYYYY = (date) => {
  let d = new Date(date),
    month = "" + (d.getMonth() + 1),
    day = "" + d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  return [month, day, year].join("-");
};

export const isValidMob = (mob) => {
  let isValid;
  if (/^[6-9]\d{9}$/.test(mob)) {
    isValid = true;
  } else {
    isValid = false;
  }
  return isValid;
};

export const emailPattern =
  /^[A-Za-z0-9]+(?:[!#$%&'*+\-/=?^_`{|}~.][A-Za-z0-9]+)*@[A-Za-z0-9]+(?:[.-][A-Za-z0-9]+)*\.[A-Za-z]{2,}$/;

export const numberPattern = /^\d*$/;

export const alphaNumericPattern = /^[a-zA-Z0-9]*$/;

export const alphaNumericPatternSpace = /^[a-zA-Z0-9\s]+$/;

export const alphabetsPattern = /^[a-zA-Z ]*$/;

export const usernamePattern = /^[A-Za-z]\w{1,29}$/;

export const ifscPattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;

// FQDN validation using regular expressions
export const fqdnPattern =
  /^(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[a-zA-Z0-9._/-]*)?$/;

// URL validation using regular expressions
export const urlPattern = /^(https?:\/\/)(www\.)?\S[^$\s?#].[^\s]*$/;

export const pattern = new RegExp(
  "^([a-zA-Z]+:\\/\\/)?" + // protocol
    "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
    "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR IP (v4) address
    "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
    "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
    "(\\#[-a-z\\d_]*)?$", // fragment locator
  "i"
);

export const urlValidation = /^(https:|www\.)[^\s]*$/;

export const passwordPattern =
  /^(?!.*\s)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@!#$%&'*+\-/=?^_`{|}~.]).{8,}$/;

export const checkNameValidaton = (value) => {
  const pattern = /^[a-zA-Z ]*$/;
  return pattern.test(value);
};

export const PANPattern = /[A-Z]{5}\d{4}[A-Z]$/;
export const gstPattern = /\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d][A-Z][A-Z\d]/;

export const cinNumberPattern =
  /^([LUu])(\d{5})([A-Za-z]{2})(\d{4})([A-Za-z]{3})(\d{6})$/;

export const udhyamNumberPattern = /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/;

export const pincodePattern = /^[1-9]\d{5}$/;

export const dunsPattern = /^\d{9}$/;

export const kye_64 =
  /^(MCowBQYDK2VuAyEA[A-Za-z0-9+/]{43}=$|[A-Za-z0-9+/]{43}=)$/;

export const excludeSybmbols = [
  "}",
  "[",
  "]",
  // "#",
  "$",
  "%",
  "^",
  "*",
  "+",
  "|",
  ";",
  '"',
  "<",
  ">",
  "~",
  "`",
  "'",
  "{",
  "£",
  "€",
  "¥",
  "©",
  "®",
  "•",
  "°",
  "©",
];
export const internationalMobilePattern = /^[0-9()\-\s]+$/;
export const checkValidation = (validationType, value, generatedCaptcha) => {
  let errorPresent = false;
  if (validationType === "email") {
    errorPresent = !emailPattern.test(value);
  } else if (validationType === "multiEmail") {
    let mailSplit = value?.split(",");
    let checkMailValidation = mailSplit?.some(
      (item) => !emailPattern.test(item)
    );
    errorPresent = checkMailValidation;
  } else if (validationType === "name") {
    // errorPresent = !value?.trim();
    errorPresent = typeof value === "string" ? !value.trim() : !value;
  } else if (validationType === "mobile") {
    errorPresent = !isValidMob(value);
  } else if (validationType === "gst") {
    errorPresent = !gstPattern.test(value?.toUpperCase());
  } else if (validationType === "pan") {
    errorPresent = !PANPattern.test(value?.toUpperCase());
  } else if (validationType === "alpha") {
    errorPresent = !alphaNumericPattern.test(value) || !value;
  } else if (validationType === "alphaWithSpace") {
    errorPresent = !alphaNumericPatternSpace.test(value) || !value.trim();
  } else if (validationType === "number") {
    errorPresent = !numberPattern.test(value) || !+value;
  } else if (validationType === "password") {
    errorPresent = !value || !passwordPattern.test(value) || value.length < 8;
  } else if (validationType === "url") {
    errorPresent = !pattern.test(value);
  } else if (validationType === "urlEncrypted") {
    errorPresent = !urlValidation.test(value);
  } else if (validationType === "text") {
    errorPresent = !value;
  } else if (validationType === "cin") {
    errorPresent = !cinNumberPattern.test(value?.toUpperCase());
  } else if (validationType === "udhyam") {
    errorPresent = !udhyamNumberPattern.test(value?.toUpperCase());
  } else if (validationType === "dropDown") {
    errorPresent = !value;
  } else if (validationType === "pincode") {
    errorPresent = !pincodePattern.test(value);
  } else if (validationType === "captcha") {
    errorPresent = value !== generatedCaptcha.toUpperCase();
  } else if (validationType === "duns") {
    errorPresent = !dunsPattern.test(value);
  } else if (validationType === "alphabets") {
    errorPresent = !alphabetsPattern.test(value);
  } else if (validationType === "username") {
    errorPresent = !usernamePattern.test(value);
  } else if (validationType === "date") {
    errorPresent = !value || value === null;
  } else if (validationType === "fqdn") {
    errorPresent = !fqdnPattern.test(value);
  } else if (validationType === "internationMobile") {
    errorPresent = !internationalMobilePattern.test(value);
  } else if (validationType === "ifsc") {
    errorPresent = !ifscPattern.test(value);
  } else if (validationType === "kye_64") {
    errorPresent = !kye_64.test(value);
  }
  return errorPresent;
};

export const hideNavigation = [
  "/ping",
  "/404",
  "/sign-up",
  "/login",
  "/welcome",
  "/basic-info",
  "/forgot-password/:id",
  "/forgot-page",
  "/successfull-signup",
  "/set-password",
  "/accept-sp-map/*",
  "/reject-sp-map/*",
  "/user-confirmation",
  "/merchant-registration",
  "/unsubscribe",
  // "/change-password",
];

export const renderList = (tableList, getCount, perPage) => {
  let dataCopy = [...tableList];
  let blankDataSet = [];
  blankDataSet.push(dataCopy.slice(0, perPage));
  for (let i = 1; i < getCount; i++) {
    let getData = [...tableList];
    blankDataSet.push(getData.slice(i * perPage, (i + 1) * perPage));
  }
  return blankDataSet;
};

// Get Drop down data

export const status = [
  { value: 1, label: "Active" },
  { value: 0, label: "Inactive" },
];

// Get role dropdown data
export const getRoleData = async () => {
  const res = await apiCallPost(URLS.GET_ADMINROLE_LISTING, {}, true);
  if (res?.status === 200) {
    const options = res?.data?.data?.list?.map((data) => {
      return {
        label: data.role_name,
        value: data.role_id,
      };
    });
    return options;
  }
};

// Get Category dropdown data

export const getCategoryData = async () => {
  const res = await apiCallPost(URLS.GET_CATEGORY_LISTING, {}, true);
  if (res?.status === 200) {
    const options = res?.data?.data?.list?.map((data) => {
      return {
        label: data.name,
        value: data.category_id,
      };
    });
    return options;
  }
};

// Get Transaction type dropdown data
export const getTransactionData = async () => {
  const res = await apiCallPost(URLS.GET_TRANSACTION_TYPE, {}, true);
  if (res?.status === 200) {
    const options = res?.data?.data?.list?.map((data) => {
      return {
        label: data.name,
        value: data.transaction_type_id,
      };
    });
    return options;
  }
};

// Get API version dropdown data
export const getAPIVersionData = async () => {
  const res = await apiCallPost(URLS.GET_VERSION_LISTING, {}, true);
  if (res?.status === 200) {
    const options = res?.data?.data?.list?.map((data) => {
      return {
        label: data.version,
        value: data.api_version_id,
      };
    });
    return options;
  }
};

// Get Question ROle map dropdown data
export const getRoleMapData = async () => {
  const res = await apiCallPost(URLS.GET_ROLE_MAP_LIST, {}, true);
  if (res?.status === 200) {
    const options = res?.data?.data?.list?.map((data) => {
      return {
        label: data.question_title,
        value: data.question_id,
      };
    });
    return options;
  }
};

export const getStagingColor = (stage = "") => {
  let key = "";
  const _stage = stage?.toLowerCase().split(" ").join("");
  switch (_stage) {
    case "pending":
    case "onhold":
    case "rejected":
    case "suspended":
    case "slotrejected":
    case "demorejected":
    case "unsubscribed":
    case "overdue":
    case "consistent":
    case "disabled":
    case "disable":
    case "slabreached":
      key = globalClasses.statusRed;
      break;
    case "submitted":
    case "booked":
    case "whitelisted":
    case "complete":
    case "verifying":
      key = globalClasses.statusBlue;
      break;
    case "integrationin-progress":
    case "inprogress":
    case "integrationinprogress":
    case "pendingactivation":
    case "requested":
    case "draft":
    case "open":
    case "initiated":
    case "slaapproaching":
      key = globalClasses.statusYellow;
      break;
    case "live":
    case "liveonnetwork":
    case "active":
    case "confirmed":
    case "verified":
    case "approved":
    case "successful":
    case "completed":
    case "subscribed":
    case "closed":
    case "compliant":
    case "resolved":
    case "live(uo)":
      key = globalClasses.statusGreen;
      break;
    default:
      key = globalClasses.statusGrey;
      break;
  }
  return key;
};

export const getSLAIssuesColor = (stage = "") => {
  let key = "";
  const _stage = stage?.toLowerCase().split(" ").join("");
  switch (_stage) {
    case "pending":
    case "onhold":
    case "rejected":
    case "suspended":
    case "slotrejected":
    case "demorejected":
    case "unsubscribed":
    case "overdue":
    case "consistent":
    case "disabled":
    case "slabreached":
    case "open":
    case "actionpending":
    case "actionpendingfromyou":
    case "actionpendingatcustomer":
    case "actionpendingatcomplainant":
      key = globalClasses.statusRed;
      break;
    case "submitted":
    case "live(uo)":
    case "booked":
    case "whitelisted":
    case "complete":
    case "ondcissues":
      key = globalClasses.statusBlue;
      break;
    case "integrationin-progress":
    case "inprogress":
    case "integrationinprogress":
    case "pendingactivation":
    case "requested":
    case "draft":
    case "initiated":
    case "slaapproaching":
    case "directcustomerissues":
      key = globalClasses.statusYellow;
      break;
    case "live":
    case "liveonnetwork":
    case "active":
    case "confirmed":
    case "verified":
    case "approved":
    case "successful":
    case "completed":
    case "subscribed":
    case "closed":
    case "compliant":
    case "resolved":
    case "participantsissues":
      key = globalClasses.statusGreen;
      break;
    default:
      key = globalClasses.statusGrey;
      break;
  }
  return key;
};

export const MAX_SUBJECT_LIMIT = 150;
export const MAX_MESSAGE_LIMIT = 2500;

// Encryption and Decryption Impletation
const secretKey = process.env.REACT_APP_REDUX_ENCRYPTION_SECRET_KEY;

// Encrypt data
export const encryptData = (data) => {
  const ciphertext = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    secretKey
  ).toString();
  return encodeURIComponent(ciphertext);
};

// Decrypt data
export const decryptData = (ciphertext) => {
  const decodedCiphertext = decodeURIComponent(ciphertext);
  const bytes =
    ciphertext && CryptoJS.AES.decrypt(decodedCiphertext, secretKey);
  const decryptedData =
    ciphertext && JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  return decryptedData;
};

export const ENV_ACCESS_TABS = [
  // {
  //   id: 0,
  //   name: "ONDC Sandbox Request",
  //   selected: true,
  //   pending: 0,
  // },
  {
    id: 1,
    name: "Staging Request",
    selected: false,
    pending: 0,
  },
  {
    id: 2,
    name: "Pre-prod / Beta-Prod / Prod",
    selected: false,
    pending: 0,
  },
];

export const GET_RESPONSE_TYPES_CODE = (code) => {
  switch (code) {
    case "Text":
      return 0;
    case "Dropdown":
      return 1;
    case "Checkbox":
      return 2;
    case "Radio":
      return 3;
    case "Textarea":
      return 4;
    case "Upload":
      return 5;
    case "Date":
      return 6;
    case "DateTime":
      return 7;
    case STAG_SUBS_ID:
      return 8;
    case PRE_PROD_SUBS_ID:
      return 9;
    case PROD_SUBS_ID:
      return 10;
    case STAG_REGISTRY:
      return 11;
    case PRE_PROD_REGISTRY:
      return 12;
    case PROD_REGISTRY:
      return 13;
    case PRE_PROD_NO_DATA:
      return 14;
    case PROD_NO_DATA:
      return 15;
    case PRE_PROD_NO_DATA_STATUS:
      return 16;
    case BETA_PROD_NO_DATA_STATUS:
      return 17;
    case PRAMAAN:
      return 18;
    case CORE_LOG_VERIFICATION:
      return 19;
    case IGM_LOG_VERIFICATION:
      return 20;
    case RSF_LOG_VERIFICATION:
      return 21;
    case CATALOGUE_REJECT:
      return 22;
    case CATALOGUE_SCORE:
      return 23;
  }
};

export const GET_RESPONSE_TYPES_LABEL = (code) => {
  switch (code) {
    case 0:
      return "Text";
    case 1:
      return "Dropdown";
    case 2:
      return "Checkbox";
    case 3:
      return "Radio";
    case 4:
      return "Textarea";
    case 5:
      return "Upload";
    case 6:
      return "Date";
    case 7:
      return "DateTime";
    case 8:
      return STAG_SUBS_ID;
    case 9:
      return PRE_PROD_SUBS_ID;
    case 10:
      return PROD_SUBS_ID;
    case 11:
      return STAG_REGISTRY;
    case 12:
      return PRE_PROD_REGISTRY;
    case 13:
      return PROD_REGISTRY;
    case 14:
      return PRE_PROD_NO_DATA;
    case 15:
      return PROD_NO_DATA;
    case 16:
      return PRE_PROD_NO_DATA_STATUS;
    case 17:
      return BETA_PROD_NO_DATA_STATUS;
    case 18:
      return PRAMAAN;
    case 19:
      return CORE_LOG_VERIFICATION;
    case 20:
      return IGM_LOG_VERIFICATION;
    case 21:
      return RSF_LOG_VERIFICATION;
    case 22:
      return CATALOGUE_REJECT;
    case 23:
      return CATALOGUE_SCORE;
  }
};

export const createOptions = (data, label, value) => {
  let dataSet = [];
  if (data?.length > 0) {
    data.map((option) => {
      let dataObj = {
        value: option?.[value],
        label: option?.[label],
      };
      dataSet.push(dataObj);
    });
  }
  if (value === "uuid") {
    dataSet.sort((a, b) => a?.label?.localeCompare(b?.label));
  }
  return dataSet;
};
export const changeStrInTime = (time) => {
  let _time = time?.split(":");
  let timestamp = "";
  const dateTime = moment().set({
    hours: _time?.[0],
    minutes: _time?.[1],
    seconds: _time?.[2],
  });
  timestamp = dateTime?.toISOString();
  return timestamp;
};

export const MAX_REMARK_CHAR = 150;
export const objectToQueryString = (obj) => {
  const keys = Object.keys(obj);
  const keyValuePairs = keys.map((key) => {
    return encodeURIComponent(key) + "=" + encodeURIComponent(obj[key]);
  });
  return keyValuePairs.join("&");
};

export const getOfferMetaData = async (payload = {}) => {
  const res = await apiCallPost(URLS.OFFER_META, payload, true, false);
  if (res?.status === 200 && res?.data?.status === "success") {
    return res?.data?.data;
  }
};

export const makePaloadArr = (opt = []) => {
  let optionArray = [];
  opt?.forEach((data) => {
    if (data) {
      optionArray.push(+data?.value);
    }
  });
  return optionArray;
};

export const validSeqNum = (evt) =>
  ["e", "E", "+", "-", "."].includes(evt.key) && evt.preventDefault();

export const statusOptions = [
  { value: "all", label: "All" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Verifying" },
  { value: "3", label: "Completed" },
  { value: "4", label: "On Hold" },
  // { value: "6", label: "Deferred" },
];

export const verticalOptions = [
  {
    label: "All",
    value: 0,
  },
  {
    value: "2",
    label: "Policy",
  },
  {
    value: "3",
    label: "Integration",
  },
  {
    value: "4",
    label: "Ops",
  },
  {
    value: "5",
    label: "Growth",
  },
];

export const PORTAL_SERVER_SHUTDOWN_MSG = "";
export const SERVICE_SHUTDOWN_ALERT = "";
export const NP_SERVER_SHUTDOWN_MSG = ``;

const getRemainingCookieTime = (cookieName) => {
  const expireTime = getCookie(cookieName);
  if (!expireTime) return null;

  const expireDate = new Date(expireTime);
  const currentTime = new Date();
  const remainingTimeMs = expireDate - currentTime; // Time left in milliseconds
  const remainingTimeMinutes = remainingTimeMs / (1000 * 60); // Convert to minutes
  return remainingTimeMinutes > 0 ? remainingTimeMinutes : 0; // return 0 if expired
};

export const refreshTokenBeforeExpire = () => {
  const remainingTimeMinutes = getRemainingCookieTime("token_expire");
  if (remainingTimeMinutes) {
    const refreshBeforeMinutes = 15; // Refresh 15 minutes before cookie expires
    // If the remaining time is greater than refreshBeforeMinutes
    if (remainingTimeMinutes < refreshBeforeMinutes) {
      // Set a timeout to refresh token (in milliseconds)
      const timeoutDuration =
        (remainingTimeMinutes - refreshBeforeMinutes) * 60 * 1000;
      setTimeout(() => {
        // Hit the API to refresh the token
        apiCallPost(URLS.REFRESH_TOKEN, {})
          .then((response) => {
            // Update the cookie with the new token and expiration
            setCookie(
              "token",
              response.data.data.token,
              response?.data?.data?.token_valid_hours
            ); // Assume 60 minutes new expiration
            setCookie(
              "token_expire",
              moment().add(+response?.data?.data?.token_valid_hours, "hours"),
              +response?.data?.data?.token_valid_hours
            );
          })
          .catch((error) => {
            console.error("Error refreshing token:", error);
          });
      }, timeoutDuration);
    } else {
      // Immediately refresh the token if less than refreshBeforeMinutes are left
      // apiCallPost(URLS.REFRESH_TOKEN, {})
      //   .then((response) => {
      //     setCookie(cookieName, response.data.data.token, 60); // Assume 60 minutes new expiration
      //   })
      //   .catch((error) => {
      //     console.error("Error refreshing token:", error);
      //   });
    }
  }
};

export const SUBSCRIBER_ID = [
  STAG_SUBS_ID,
  PRE_PROD_SUBS_ID,
  PROD_SUBS_ID,
  STAG_REGISTRY,
  PRE_PROD_REGISTRY,
  PROD_REGISTRY,
  PRE_PROD_NO_DATA,
  PROD_NO_DATA,
  PRE_PROD_NO_DATA_STATUS,
  BETA_PROD_NO_DATA_STATUS,
  PRAMAAN,
  CORE_LOG_VERIFICATION,
  IGM_LOG_VERIFICATION,
  RSF_LOG_VERIFICATION,
  CATALOGUE_SCORE,
  CATALOGUE_REJECT,
];

export const INDIAN_MOBILE_CODE = "+91";
export const INDIAN_CODE_LABEL = "IND";
export const INDIAN_COUNTRY_CODE = 101;
export const INDIAN_COUNTRY_FULL_NAME = "India";

export const getCurrentPageRecords = (
  tableBody = [],
  currentPage,
  recordsPerPage
) => {
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  return tableBody.slice(startIndex, endIndex);
};

export const MANAGE_PROFILE = "manage-profile";

export const MAX_FILE_NUMBER = 20;

// all constant of issue

export const AGAINST_ME = "Issues Raised Against Me";
export const KEY_AGAINST_ME = "raised_against_me";
export const BY_ME = "Issues Raised By Me";
export const KEY_BY_ME = "raised_by_me";

export const ALL_ISSUES = "All issues";
export const KEY_ALL_ISSUES = "all";
export const ONDC_ISSUES = "ONDC issues";
export const KEY_ONDC_ISSUES = "ondc_issue";
export const PARTICIPANT_ISSUES = "Participant Issues";
export const KEY_PARTICIPANT_ISSUES = "participant_issue";
export const DIRECT_CUSTOMER_ISSUES = "Direct Customer Issues";
export const KEY_DIRECT_CUSTOMER_ISSUES = "direct_customer_issue";
export const OTHER_CHANNEL = "Other Issues";
export const KEY_OTHER_CHANNEL = "other_channel_issue";

export const ISSUE_CATEGORY = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Tech Issues",
    value: "tech_issues",
  },
  {
    label: "Compliance",
    value: "compliance",
  },
];

export const ISSUE_TYPE = [
  {
    label: ALL_ISSUES,
    value: KEY_ALL_ISSUES,
  },
  {
    label: ONDC_ISSUES,
    value: KEY_ONDC_ISSUES,
  },
  {
    label: PARTICIPANT_ISSUES,
    value: KEY_PARTICIPANT_ISSUES,
  },
  {
    label: DIRECT_CUSTOMER_ISSUES,
    value: KEY_DIRECT_CUSTOMER_ISSUES,
  },
];

// DD/MM/YYYY, H:mm
export const getDateWithTime = (date) => {
  if (date) {
    return moment(date).isValid() ? moment(date).format("DD/MM/YYYY h:mm") : "";
  }
};

export const USER_TYPE = [
  { value: 1, label: "Admin" },
  { value: 2, label: "Member" },
  { value: 3, label: "Issue Agent" },
];

export const ISSUE_RESOLUTION_HUB = [
  { value: "ondc_issues", label: "ONDC Issues" },
  { value: "participant_issues", label: "Participant Issues" },
  { value: "direct_customer_issues", label: "Direct Customer Issues" },
];

export const SERVICE_PROVIDER = "SERVICE PROVIDER";
export const MANAGE_USER = "MANAGE USER";
export const REGISTRY_INFO = "REGISTRY INFO";
export const DISABLE_CONFIG = "DISABLE CONFIGURATION";

export const addClassInBody = (stateName, clsName, clsNameSecond = "") => {
  // Edge case: no document
  if (typeof document === "undefined") {
    return () => {};
  }

  // Edge case: Invalid primary class name
  if (!clsName || typeof clsName !== "string" || !clsName.trim()) {
    console.warn("addClassInBody: Invalid clsName provided");
    return () => {};
  }

  // Normalize class names
  const primaryClass = clsName.trim();
  const secondaryClass = clsNameSecond?.trim() || "";

  if (stateName) {
    document.body.classList.add(primaryClass);
    // Only remove secondary class if it exists and is not empty
    if (secondaryClass) {
      document.body.classList.remove(secondaryClass);
    }
  } else {
    document.body.classList.remove(primaryClass);
    // Only add secondary class if it exists and is not empty
    if (secondaryClass) {
      document.body.classList.add(secondaryClass);
    }
  }

  // Cleanup function
  return () => {
    document.body.classList.remove(primaryClass);
    if (secondaryClass) {
      document.body.classList.remove(secondaryClass);
    }
  };
};

export const selectedFilterSearchRoute = [
  "/issues",
  "/view-issues",
  "/issue-form",
  "/admin/issues",
  "/admin/view-issues",
  "/admin/issue-form",
];

export const allowKeys = [
  "raisedBy",
  "raisedFor",
  "raisedbydomain",
  "raisedfordomain",
];

export const isApiSuccess = (response) =>
  response?.status === 200 && response?.data?.status === "success";

export const allowedTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // docx
  "application/msword", // doc
  "image/png",
  "image/jpeg",
  "image/heic",
  ".heic",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // xlsx
  "application/vnd.ms-excel", // xls
  "application/vnd.openxmlformats-officedocument.presentationml.presentation", // pptx
  "application/vnd.ms-powerpoint", // ppt
  "application/json",
  "text/csv",
  ".mp3",
  ".mp4",
  "audio/mpeg",
  "video/mp4",
];

export const imageExtensions = ["png", "jpeg", "jpg", "heic"];

export const docExtensions = ["doc", "docx", "xls", "xlsx", "ppt", "pptx"];

export const allowedTypesAnonymous = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // docx
  "application/msword", // doc
  "image/png",
  "image/jpeg",
  "image/heic",
  ".heic",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // xlsx
  "application/vnd.ms-excel", // xls
  "application/vnd.openxmlformats-officedocument.presentationml.presentation", // pptx
  "application/vnd.ms-powerpoint", // ppt
  "application/json",
  "text/csv",
];

// Function to logout user
export const logoutFunc = async () => {
  const logoutData = await apiCallPost(URLS.USER_LOGOUT, {}, true);
  if (logoutData.status === 200) {
    store.dispatch(selectOrg(false));
    store.dispatch(selectedOrgName(""));
    removeCookie("token");
    store.dispatch(logout());
    store.dispatch(selectedFilterSearch({}));
    store.dispatch(user({}));
    document.body.classList.remove("hide-sidebar");
  }
};
