import { useContext, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";
import { getSlug } from "../../utils/api";
import NoPermission from "./NoPermission";
import UnAuthorized from "./UnAuthorized";
import { selectedFilterSearchRoute } from "../../utils/common";
import { selectedFilterSearch } from "../../redux/filterSearchPayload/filterSearchSlice";

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch();
  const location = useLocation(); // Get current location
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Get user data
  const access_token = useSelector((state) => state?.isLogin?.isLogin); // Get access token
  const accessMeData = useContext(PermissionContext)?.accessPermissions; // Get access permissions
  const adminURL = location.pathname?.includes("admin"); // Check if admin URL
  const isAdmin = userData.is_admin; // Check if user is admin
  const showOnlyIssueResolutionHub =
    useContext(PermissionContext)?.meData?.showOnlyIssueResolutionHub;

  const commonRoutes = [
    "/change-password",
    "/change-mobile-number",
    "/view-issues",
  ]; // Common routes

  //white listed routes for issues resolution hub
  const whiteListedRoutes = [
    "/issues",
    "/change-password",
    "/change-mobile-number",
    "/view-issues",
    "/resources",
    "/view-notification",
    "/help",
    "/issue-form",
  ];

  useEffect(() => {
    const isSelectedFilterSearchRoute = selectedFilterSearchRoute.includes(
      location.pathname
    );

    if (!isSelectedFilterSearchRoute) {
      dispatch(
        selectedFilterSearch({
          type: isAdmin
            ? "issueResolFiltSearchAdmin"
            : "issueResolFiltSearchNP",
          payload: {},
        })
      );
    }
  }, [location.pathname]);

  if (!isAdmin && showOnlyIssueResolutionHub) {
    const isWhiteListedRoute = whiteListedRoutes.find(
      (route) => location.pathname === route
    );
    if (!isWhiteListedRoute) {
      return <NoPermission permission={showOnlyIssueResolutionHub} />;
    }
  }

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
