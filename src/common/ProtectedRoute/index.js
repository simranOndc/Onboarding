import React, { useContext } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";
import { getSlug } from "../../utils/api";
import NoPermission from "./NoPermission";
import UnAuthorized from "./UnAuthorized";

const ProtectedRoute = ({ children }) => {
  const location = useLocation(); // Get current location
  const userData = useSelector((state) => state.userDetails.user); // Get user data
  const access_token = useSelector((state) => state?.isLogin?.isLogin); // Get access token
  const accessMeData = useContext(PermissionContext)?.accessPermissions; // Get access permissions
  const adminURL = location.pathname?.includes("admin"); // Check if admin URL
  const isAdmin = userData.is_admin; // Check if user is admin
  const commonRoutes = ["/change-password", "/change-mobile-number"]; // Common routes
  const isCommon = commonRoutes.find((route) => location.pathname === route); // Check if route is common
  if (isCommon) {
    if (!access_token) {
      return <UnAuthorized isAdmin={isAdmin} access_token={access_token} />;
    }
  } else {
    if (!adminURL) {
      //checking for user login
      if (!access_token || isAdmin) {
        return <UnAuthorized isAdmin={isAdmin} access_token={access_token} />;
      }
    } else {
      //checking for admin login
      if (!access_token || !isAdmin) {
        return <UnAuthorized isAdmin={isAdmin} access_token={access_token} />;
      }
      let getURL = getSlug();
      let permissions;
      if (accessMeData.length) {
        permissions = [...accessMeData];
      }
      const getPermissions = permissions?.find((item) => getURL === item?.slug);
      if (!getPermissions?.can_view) {
        return <NoPermission permission={getPermissions?.can_view} />;
      }
    }
  }
  return <>{children}</>;
};

export default ProtectedRoute;
