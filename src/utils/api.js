/* eslint-disable */
import Axios from "axios";
import CryptoJS from "crypto-js";
import swal from "sweetalert";
import { getCookie, removeCookie } from "../common/CookieUtil";
import { logout } from "../redux/login/loginSlice";
import { startLoader, stopLoader } from "../redux/misc";
import { store } from "../redux/store";
import { user } from "../redux/userDetails/userSlice";

let Buffer = require("buffer").Buffer;

const encrypt = process.env.REACT_APP_ENCRYPT;
const secretKey = process.env.REACT_APP_REDUX_ENCRYPTION_SECRET_KEY;

let apiInitiatedCount = 0;
let apiCompletedCount = 0;

const stopLoaderGFn = () => {
  if (apiInitiatedCount === apiCompletedCount) {
    store.dispatch(stopLoader());
  }
};

function makeChecksum(length = 25) {
  let result = "";
  const characters = process.env.REACT_APP_CHECKSUM_CHAR;
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

const checkSumFailed = () => {
  swal({
    text: "Unauthorised",
    buttons: {
      yes: {
        text: "Ok",
        value: true,
      },
      closeModal: true,
    },
  }).then(() => {});
  return;
};
const systemLogout = async () => {
  document.body.classList.remove("hide-sidebar");
  removeCookie("token");
  store.dispatch(logout());
  store.dispatch(user({}));
};
// A generic GET api function
export const apiCallGet = async (
  url,
  // reset = false,
  token = true,
  showLoading = true
) => {
  const checksum = makeChecksum();
  url = `${url}?checksum=${checksum}`;
  if (showLoading) {
    apiInitiatedCount++;
    store.dispatch(startLoader());
  }
  const breakUrl = url.split("?");
  const baseURL = breakUrl[0];
  const queryOBJ = breakUrl[1]
    ? JSON.parse(
        '{"' +
          decodeURI(breakUrl[1])
            .replace(/"/g, '\\"')
            .replace(/&/g, '","')
            .replace(/=/g, '":"') +
          '"}'
      )
    : "";
  const encodedBody =
    encrypt === "YES"
      ? Buffer.from(JSON.stringify(queryOBJ)).toString("base64")
      : queryOBJ;
  try {
    const tokenKey = getCookie("token");
    const headers = token ? { Authorization: `Bearer ${tokenKey}` } : {};
    let response = await Axios.get(
      encrypt === "YES" ? `${baseURL}?${encodedBody}` : url,
      { headers }
    );
    if (showLoading) {
      apiCompletedCount++;
      stopLoaderGFn();
    }
    const dataDecript =
      encrypt === "YES"
        ? Buffer.from(response.data, "base64").toString("utf8")
        : JSON.stringify(JSON.stringify(response.data));
    const data = JSON.parse(JSON.parse(dataDecript));
    if (data.checksum !== checksum) {
      return checkSumFailed();
    }
    return { ...response, data: data };
  } catch (error) {
    if (showLoading) {
      apiCompletedCount++;
      stopLoaderGFn();
    }
    let dataDecript =
      encrypt === "YES"
        ? Buffer.from(error?.response?.data, "base64").toString("utf8")
        : JSON.stringify(JSON.stringify(error?.response?.data));
    dataDecript = JSON.parse(JSON.parse(dataDecript));
    const errorMsg = dataDecript?.error?.message?.err_msg;

    if (errorMsg) {
      if (errorMsg === "Invalid access.") {
        // swal("Session expired").then(() => {
        swal({
          text: "Session expired",
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        }).then(() => {
          systemLogout();
        });
      }
    }
    return { ...error, response: { ...error.response, data: dataDecript } };
  }
};

export const getSlug = () => {
  const pathName = window?.location?.pathname || "";
  const lastPathArr = pathName ? pathName.split("/") : [];
  return lastPathArr.length ? lastPathArr[lastPathArr?.length - 1] : "";
};

export const apiCallPost = async (
  url,
  body,
  token = true,
  showLoading = true,
  encryption = true
) => {
  const performEncryption = encrypt === "YES" && encryption;
  const checksum = makeChecksum();
  body.checksum = checksum;
  body.slug = getSlug();
  if (showLoading) {
    apiInitiatedCount++;
    store.dispatch(startLoader());
  }
  try {
    const tokenKey = getCookie("token");
    const headers = token ? { Authorization: `Bearer ${tokenKey}` } : {};

    const encodedBody = performEncryption
      ? CryptoJS.AES.encrypt(JSON.stringify(body), secretKey).toString()
      : body;

    const response = performEncryption
      ? await Axios.post(url, { data: encodedBody }, { headers })
      : await Axios.post(url, encodedBody, { headers });

    if (showLoading) {
      apiCompletedCount++;
      stopLoaderGFn();
    }

    const dataDecript = performEncryption
      ? CryptoJS.AES.decrypt(response.data, secretKey).toString(
          CryptoJS.enc.Utf8
        )
      : JSON.stringify(JSON.stringify(response?.data || ""));

    const data = JSON.parse(JSON.parse(dataDecript));

    if (data.checksum !== checksum) {
      return checkSumFailed();
    }
    return { ...response, data: data };
  } catch (error) {
    if (showLoading) {
      apiCompletedCount++;
      stopLoaderGFn();
    }
    let dataDecript = performEncryption
      ? CryptoJS.AES.decrypt(error?.response?.data, secretKey).toString(
          CryptoJS.enc.Utf8
        )
      : JSON.stringify(JSON.stringify(error?.response?.data || ""));

    const data = JSON.parse(JSON.parse(dataDecript));
    const errorMsg = data?.error?.message?.err_msg || "Something went wrong";

    if (errorMsg) {
      if (errorMsg === "Invalid access.") {
        swal({
          text: "Session expired",
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        }).then(() => {
          systemLogout();
        });
      } else {
        swal({
          text: errorMsg,
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        });
      }
    }
    return { ...error, response: { ...error.response, data: data } };
  }
};

// export const apiCallPost = async (
//   url,
//   body,
//   token = true,
//   showLoading = true,
//   encryption = true
// ) => {
//   const performEncryption = encrypt === "YES" && encryption;
//   const checksum = makeChecksum();
//   body.checksum = checksum;
//   body.slug = getSlug();
//   if (showLoading) {
//     apiInitiatedCount++;
//     store.dispatch(startLoader());
//   }
//   try {
//     const tokenKey = getCookie("token");
//     const headers = token ? { Authorization: `Bearer ${tokenKey}` } : {};

//     const encodedBody = performEncryption
//       ? Buffer.from(JSON.stringify(body)).toString("base64")
//       : body;
//     const response = await Axios.post(url, encodedBody, { headers });
//     if (showLoading) {
//       apiCompletedCount++;
//       stopLoaderGFn();
//     }
//     const dataDecript = performEncryption
//       ? Buffer.from(response.data, "base64").toString("utf8")
//       : JSON.stringify(JSON.stringify(response?.data || ""));
//     const data = JSON.parse(JSON.parse(dataDecript));
//     if (data.checksum !== checksum) {
//       return checkSumFailed();
//     }
//     return { ...response, data: data };
//   } catch (error) {
//     if (showLoading) {
//       apiCompletedCount++;
//       stopLoaderGFn();
//     }
//     let dataDecript = performEncryption
//       ? Buffer.from(error?.response?.data, "base64").toString("utf8")
//       : JSON.stringify(JSON.stringify(error?.response?.data || ""));
//     dataDecript = JSON.parse(JSON.parse(dataDecript));
//     const errorMsg =
//       dataDecript?.error?.message?.err_msg || "Something went wrong";

//     if (errorMsg) {
//       if (errorMsg === "Invalid access.") {
//         // swal("Session expired").then(() => {
//         swal({
//           text: "Session expired",
//           buttons: {
//             yes: {
//               text: "Ok",
//               value: true,
//             },
//             closeModal: true,
//           },
//         }).then(() => {
//           systemLogout();
//         });
//       } else {
//         swal({
//           text: errorMsg,
//           buttons: {
//             yes: {
//               text: "Ok",
//               value: true,
//             },
//             closeModal: true,
//           },
//         });
//       }
//     }
//     return { ...error, response: { ...error.response, data: dataDecript } };
//   }
// };

export const fileCallPost = async (
  url,
  body,
  token = true,
  showLoading = true
) => {
  const checksum = makeChecksum();
  body.append("checksum", checksum);
  body.append("slug", getSlug());
  if (showLoading) {
    apiInitiatedCount++;
    store.dispatch(startLoader());
  }
  try {
    const tokenKey = getCookie("token");
    const headers = token ? { Authorization: `Bearer ${tokenKey}` } : {};

    const response = await Axios.post(url, body, { headers });
    if (showLoading) {
      apiCompletedCount++;
      stopLoaderGFn();
    }
    if (response?.data?.checksum !== checksum) {
      return checkSumFailed();
    }
    return response;
  } catch (error) {
    if (showLoading) {
      apiCompletedCount++;
      stopLoaderGFn();
    }
    const errorMsg = error?.response?.data?.error?.message?.err_msg + "";

    if (errorMsg) {
      if (errorMsg === "Invalid access.") {
        swal({
          text: "Session expired",
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        }).then(() => {
          systemLogout();
        });
      } else {
        swal({
          text: errorMsg,
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        });
      }
    }
    return error;
  }
};
