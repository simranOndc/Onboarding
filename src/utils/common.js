import CryptoJS from "crypto-js";
import moment from "moment/moment";
import { getCookie } from "../common/CookieUtil";
import {
  BETA_PROD_NO_DATA_STATUS,
  PRE_PROD_NO_DATA,
  PRE_PROD_NO_DATA_STATUS,
  PRE_PROD_REGISTRY,
  PRE_PROD_SUBS_ID,
  PROD_NO_DATA,
  PROD_REGISTRY,
  PROD_SUBS_ID,
  STAG_REGISTRY,
  STAG_SUBS_ID,
} from "../dashboard/Admin/ManagePlanSet/ManageRequirement/constant";
import { globalClasses } from "../styles/statusStyled";
import { apiCallPost } from "./api";
import { setCookie } from "./cookies";
import { URLS } from "./endpoints";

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

// export const fqdnPattern =
//   /(?=^.{4,253}\.?$)(^((?!-)[a-zA-Z0-9-]{1,63}(?<!-)\.)+[a-zA-Z]{2,63}\.?$)/;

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
    errorPresent = !value?.trim();
  } else if (validationType === "mobile") {
    errorPresent = !isValidMob(value);
  } else if (validationType === "gst") {
    errorPresent = !gstPattern.test(value?.toUpperCase());
  } else if (validationType === "pan") {
    errorPresent = !PANPattern.test(value?.toUpperCase());
  } else if (validationType === "alpha") {
    errorPresent = !alphaNumericPattern.test(value) || !value;
  } else if (validationType === "alphaWithSpace") {
    errorPresent = !alphaNumericPatternSpace.test(value) || !value;
  } else if (validationType === "number") {
    errorPresent = !numberPattern.test(value) || !+value;
  } else if (validationType === "password") {
    errorPresent = !value || !passwordPattern.test(value) || value.length < 8;
  } else if (validationType === "url") {
    errorPresent = !pattern.test(value);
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
    errorPresent = value === null;
  } else if (validationType === "fqdn") {
    errorPresent = !fqdnPattern.test(value);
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
      key = globalClasses.statusRed;
      break;
    case "submitted":
    case "advancestage":
    case "booked":
    case "whitelisted":
    case "complete":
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
const secretKey =
  "YTYTTRTG545434455667FFFF%%Fgffgfgfgxdsekplp%$%$$#@#^))((*&&*%^@!~mnvccf";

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
  {
    id: 0,
    name: "ONDC Sandbox Request",
    selected: true,
    pending: 0,
  },
  {
    id: 1,
    name: "Staging",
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
  { value: "2", label: "Submitted" },
  { value: "3", label: "Verified" },
  { value: "4", label: "On Hold" },
  { value: "6", label: "Deferred" },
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
    label: "Tech",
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
];
