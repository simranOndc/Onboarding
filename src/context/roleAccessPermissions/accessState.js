import { React, useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { getCookie } from "../../common/CookieUtil";
import { apiCallPost, getSlug } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import { PermissionContext } from "./accessContext";

const AccessState = (props) => {
  const location = useLocation(); // Hook for getting current location
  const [meData, setMeData] = useState(""); // State for storing user details
  const [accessPermissions, setAccessPermissions] = useState({}); //  State for storing user permissions
  const isLogin = useSelector((state) => state?.isLogin?.isLogin); // Selector for checking user login status
  const userDetail = useSelector((state) => state?.userDetails?.user) || {}; // Selector for getting user details

  const access_token = getCookie("token"); // Get access token from cookie
  // Function to get user permissions from API
  const getPermissions = async () => {
    const data = await apiCallPost(
      userDetail?.is_admin ? URLS.GET_AUTH_ADMIN_ME : URLS.GET_AUTH_ME,
      {},
      true
    );
    if (data?.status === 200) {
      setMeData(data?.data?.data);
      setAccessPermissions(
        userDetail?.is_admin
          ? data?.data?.data?.permissions
          : data?.data?.data?.rolePermissions
      );
    }
  };
  useEffect(() => {
    //Getting role permission when user login.
    if (access_token) {
      getPermissions();
    } else {
      resetData();
    }
  }, [isLogin]);

  useEffect(() => {
    //Getting role permission when user complete signup and fill basic info.
    const signUpCompleted = location.pathname === "/welcome" && access_token;
    if (signUpCompleted) {
      getPermissions();
    }
  }, [location?.pathname]);

  // Function to get admin permissions
  const getAdminPermission = () => {
    if (accessPermissions.length) {
      const slug = getSlug();
      const getPermissions = accessPermissions?.find(
        (data) => slug === data?.slug
      );
      return getPermissions;
    }
  };

  // Function to reset user data
  const resetData = () => {
    setAccessPermissions({});
    setMeData("");
  };

  const contextValue = useMemo(
    () => ({
      accessPermissions,
      getPermissions,
      meData,
      getAdminPermission,
      resetData,
    }),
    [accessPermissions, getPermissions, meData, getAdminPermission, resetData]
  );

  return (
    <PermissionContext.Provider value={contextValue}>
      {props.children}
    </PermissionContext.Provider>
  );
};

export default AccessState;
