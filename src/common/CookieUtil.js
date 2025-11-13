import { encryptData } from "../utils/common";

/* eslint-disable no-restricted-syntax */
export const setCookie = (name, value, hoursToLive = 1) => {
  if (document) {
    // Encode value in order to escape semicolons, commas, and whitespace
    let cookie = `${name}=${encodeURIComponent(value)}; secure`;
    // let cookie = `${name}=${encodeURIComponent(value)}`; // Revert after testing

    if (typeof hoursToLive === "number") {
      /* Sets the max-age attribute so that the cookie expires
        after the specified number of days */
      cookie += `; max-age=${hoursToLive * 60 * 60}; path=/`;

      document.cookie = cookie;
    } else {
      const encryptedCredentials = encryptData(value);
      document.cookie = `${name}=${encryptedCredentials}`;
    }
  }
};

export const getCookie = (name, externalCookies) => {
  const cookie =
    typeof document !== "undefined" ? document.cookie : externalCookies;
  if (cookie) {
    // Split cookie string and get all individual name=value pairs in an array
    const cookieArr = cookie.split(";");

    // Loop through the array elements
    for (const cookieElement of cookieArr) {
      const cookiePair = cookieElement.split("=");

      /* Removing whitespace at the beginning of the cookie name
        and compare it with the given string */
      if (name === cookiePair[0].trim()) {
        // Decode the cookie value and return
        return decodeURIComponent(cookiePair[1]);
      }
    }
  }

  // Return null if not found
  return null;
};

export const removeCookie = (name) => {
  document.cookie = `${name}=; Expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/`;
};
