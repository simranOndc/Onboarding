import { useContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, matchPath, useLocation, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { logout } from "../../../../redux/login/loginSlice";
import { user } from "../../../../redux/userDetails/userSlice";
import { apiCallPost, fileCallPost } from "../../../../utils/api";
import { hideNavigation } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { removeCookie } from "../../../CookieUtil";
import MessageNotification from "../../../NotificationMessage/NotificationMessage";
import { ToastMessages } from "../../../ToastMessages";
import ChangePasswordIcon from "../../../icons/ChangePasswordIcon";
import ChangeProfileIcon from "../../../icons/ChangeProfileIcon";
import DropDownIcon from "../../../icons/DropDownIcon";
import HumbergerIcon from "../../../icons/HumbergerIcon";
import LogoutIcon from "../../../icons/LogoutIcon";
import MobileIcon from "../../../icons/MobileIcon";
import NotificationIcon from "../../../icons/NotificationIcon";
import ProfileIcon from "../../../icons/ProfileIcon";
import ProfileOutline from "../../../icons/ProfileOutline";
// import QuestionIcon from "../../../icons/QuestionIcon";
import ResourceIcon from "../../../icons/ResourceIcon";
import ImageCrop from "../../../imageCrop";
import HeaderNav from "./HeaderNav";
import { HeaderBox } from "./styled";
import { selectedFilterSearch } from "../../../../redux/filterSearchPayload/filterSearchSlice";
import EnableUserIcon from "../../../icons/EnableUserIcon";
import {
  selectedOrgName,
  selectOrg,
} from "../../../../redux/selectOrganisation/selectOrganisationSlice";
import SelectOrgPopUp from "../../../SelectOrganisation/SelectOrgPopUp";
import { setIsFormDirtyAction } from "../../../../redux/misc";
import { unsavedChangesRoutes } from "./constant";

const Navigation = () => {
  // State variables for managing header data and show info popup
  const ref = useRef(); // Reference for dropdown menu
  const isFormDirty = useSelector((state) => state.misc.isFormDirty);
  const dispatch = useDispatch();
  const [showMenu, setShowMenu] = useState(false);
  const [isUserDropdown, setIsUserDropdown] = useState(false);
  const [userInfo, setUserInfo] = useState("");
  // const [isEmailNotification, setIsEmailNotification] = useState(false);
  const [isMessageNotification, setIsMessageNotification] = useState(false);
  const [notificationModal, setNotificationModal] = useState(false);
  const [unReadListing, setUnReadListing] = useState([]);
  // const [unReadCount, setUnReadCount] = useState(0);
  const [notificationList, setNotificationList] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [profilePicPopup, setProfilePicPopup] = useState(false);
  const refreshVal = useSelector((state) => state?.refresh?.refreshHeader);
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const isSelectOrgOpen = useSelector(
    (state) => state?.selectOrganisationSlice?.isSelectOrg
  );

  const navigate = useNavigate();
  const accessMeData = useContext(PermissionContext)?.meData;

  // Function to set child value to parent
  const setChildToParentValue = (value) => {
    setShowMenu(value);
  };

  // Function to get user data on component mount
  const callUser = async () => {
    if (isLogin) {
      fetchMeAPI();
    }
  };

  // Function to fetch user data
  const fetchMeAPI = async () => {
    setUserInfo(accessMeData);
    if (accessMeData?.user) {
      dispatch(user({ ...accessMeData?.user }));
    }
  };

  // Function to get unread messages
  useEffect(() => {
    getUnreadMsg();
  }, [refreshVal]);

  // Function to check if clicked outside dropdown menu
  useEffect(() => {
    // setIsEmailNotification(false);
    setIsMessageNotification(false);
    setNotificationModal(false);
  }, [navigate]);

  useEffect(() => {
    const checkIfClickedOutside = (e) => {
      // If the menu is open and the clicked target is not within the menu,
      // then close the menu
      if (isUserDropdown && ref.current && !ref.current.contains(e.target)) {
        setIsUserDropdown(false);
      }
    };

    document.addEventListener("mousedown", checkIfClickedOutside); // Listen for mousedown events

    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", checkIfClickedOutside); // Remove the event listener when the component is unmounted
    };
  }, [isUserDropdown]);

  useEffect(() => {
    callUser(); // Fetch user data on component mount
  }, [userData?.full_name, accessMeData]);

  // Function to get unread notifications
  const unReadNotification = async (param) => {
    let url = userData.is_admin
      ? URLS.ADMIN_NOTIFICATION_LIST
      : URLS.NP_NOTIFICATION_LIST;

    const data = await apiCallPost(url, {
      ...param,
    });
    if (data?.data?.status == "success") {
      setNotificationCount(data?.data?.data?.unreadCount);
      setNotificationList(data?.data?.data);
    }
  };

  // Function to get unread messages
  useEffect(() => {
    unReadNotification({ unreadOnly: true });
  }, []);

  // Function to get unread messages
  const getUnreadMsg = async () => {
    const response = await apiCallPost(URLS.UNREAD_MSG_LIST, {}, true, false);
    if (response?.data?.status === "success") {
      setUnReadListing(response?.data?.data);
      // setUnReadCount(response?.data?.data?.unread_count);
      setUnReadListing(response?.data?.data?.list);
    }
  };

  const usePathPattern = () => {
    const { pathname } = useLocation(); // Hook for getting current location
    return hideNavigation.find((route) => matchPath(route, pathname)); // Check if the current path is in the hideNavigation array
  };
  if (usePathPattern()) {
    // If the current path is in the hideNavigation array, return false
    return <></>;
  }

  // Function to handle humberger icon click
  const humbergerHandle = () => {
    setShowMenu(!showMenu);
    if (!showMenu) {
      document.body.classList.add("overflow-hidden"); // Add overflow hidden to body
      document.querySelector(".ondc-header__nav").classList.add("openedNavBar"); // Add openedNavBar class to header nav
    } else {
      document.body.classList.remove("overflow-hidden"); // Remove overflow hidden from body
    }
  };

  // Function to logout user
  const logoutFunc = async () => {
    if (
      isFormDirty &&
      unsavedChangesRoutes.some((route) =>
        matchPath(route, window.location.pathname)
      )
    ) {
      const confirm = await ToastMessages(
        "You have unsaved changes. Are you sure you want to leave without saving?",
        false,
        "Confirmation",
        "Stay on Page",
        "Leave Without Saving"
      );
      if (!confirm || confirm === "closeModal") {
        return; // User chose to stay
      }
      dispatch(setIsFormDirtyAction(false)); // Reset dirty flag if leaving
    }
    const logoutData = await apiCallPost(URLS.USER_LOGOUT, {}, true);
    if (logoutData.status === 200) {
      dispatch(selectOrg(false));
      dispatch(selectedOrgName(""));
      removeCookie("token");
      dispatch(logout());
      dispatch(selectedFilterSearch({}));
      setIsUserDropdown(!isUserDropdown);
      dispatch(user({}));
      navigate("/login");
      document.body.classList.remove("hide-sidebar");
    }
  };

  // Function to handle notification
  // const handleNotification = () => {
  //   setIsEmailNotification(!isEmailNotification);
  //   getUnreadMsg();
  // };

  // Function to handle view notification
  const handleViewNotification = () => {
    unReadNotification({ unreadOnly: true });
    setNotificationModal(!notificationModal);
  };

  // Function to remove profile picture
  const removeProfilePic = async () => {
    ToastMessages(
      `Are you sure you want to remove profile picture?`,
      "",
      "Remove Profile Picture"
    ).then(async (status) => {
      if (status === true) {
        const formData = new FormData();
        formData.append("user_profile_image", "");
        const response = await fileCallPost(
          userData.is_admin
            ? URLS.ADMIN_PROFILE_PICTURE_HEADER
            : URLS.PROFILE_PICTURE_HEADER,
          formData,
          true
        );
        setUpdatedImage(response?.data?.data?.image_url);
        return response;
      }
    });
  };

  // Function to set updated image
  const setUpdatedImage = (url = "") => {
    const _userInfo = JSON.parse(JSON.stringify(userInfo));
    if (_userInfo?.user) {
      _userInfo.user.profile_image_url = url;
    }
    if (_userInfo?.user) {
      dispatch(user({ ..._userInfo?.user }));
    }
    setUserInfo(_userInfo);
  };

  // Function to handle file change
  const handleFileChange = async (e) => {
    const file = e;
    try {
      const formData = new FormData();
      formData.append("user_profile_image", file);
      const response = await fileCallPost(
        userData.is_admin
          ? URLS.ADMIN_PROFILE_PICTURE_HEADER
          : URLS.PROFILE_PICTURE_HEADER,
        formData,
        true
      );
      setUpdatedImage(response?.data?.data?.image_url); // Update image url
      return response;
    } catch (error) {
      // Handle error
      console.error("Error uploading file:", error);
      swal({
        text: "Error uploading file",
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
  return (
    <>
      {profilePicPopup ? (
        <ImageCrop
          closePopup={() => setProfilePicPopup(false)}
          setCroppedImage={(e) => handleFileChange(e)}
          removePic={() => removeProfilePic()}
          title="Upload Profile Picture"
          previousImage={userData?.profile_image_url || ""}
        />
      ) : (
        ""
      )}
      <HeaderBox
        className={`${
          userData.is_admin ? "admin-header" : ""
        } ondc-header bg-white`}
      >
        {showMenu && (
          <div className="w-full h-full fixed top-0 left-0 bg-black/60 z-[1]"></div>
        )}
        <div className="header-container ondc-header__top flex justify-between items-center gap-[8px] pt-[10px] pb-[10px] flex-wrap">
          <div className="ondc-header-logo-v2 w-[106px]">
            {isLogin && !userData.is_admin ? (
              accessMeData?.showOnlyIssueResolutionHub ? (
                <img src="/img/ondc-logo-blue.svg" alt="logo" />
              ) : (
                <Link to="/home">
                  <img src="/img/ondc-logo-blue.svg" alt="logo" />
                </Link>
              )
            ) : isLogin && !userData.is_admin ? (
              <Link to="/admin">
                <img src="/img/ondc-logo-blue.svg" alt="logo" />
              </Link>
            ) : (
              <Link to="/login">
                <img src="/img/ondc-logo-blue.svg" alt="logo" />
              </Link>
            )}
          </div>
          {userData.is_admin ? (
            <></>
          ) : (
            <span
              className="lg:hidden cursor-pointer"
              onClick={() => humbergerHandle()}
            >
              <HumbergerIcon />
            </span>
          )}

          <div className="ondc-header__right flex items-center justify-between w-full lg:w-auto">
            <div className="ondc-header__icon flex items-center gap-24p relative">
              {userData.is_admin ? (
                ""
              ) : (
                <Link to="/resources" className="cursor-pointer flex">
                  <ResourceIcon color="#838383" />
                </Link>
              )}

              {/* <div className="flex relative">
                <span
                  className="cursor-pointer relative"
                  onClick={() => handleNotification()}
                >
                  <MessageIcon />{" "}
                  {unReadCount >= 1 ? (
                    <span className="absolute w-[22px] h-[22px] text-center right-[-10px] top-[-5px] rounded-full bg-bgDarkYellow text-colorWhite text-sm flex justify-center items-center">
                      {unReadCount > 9 ? "9+" : unReadCount}
                    </span>
                  ) : (
                    ""
                  )}
                </span>
                {isEmailNotification && (
                  <EmailNotification
                    unReadListing={unReadListing}
                    setIsEmailNotification={setIsEmailNotification}
                  />
                )}
              </div> */}
              {/* Genral notification icons */}
              <div className="relative">
                <span
                  className="cursor-pointer flex relative"
                  onClick={() => handleViewNotification()}
                >
                  <NotificationIcon color="#838383" />
                  {notificationCount >= 1 ? (
                    <span className="absolute w-[22px] h-[22px] text-center right-[-10px] top-[-5px] rounded-full bg-bgDarkYellow text-colorWhite text-sm flex justify-center items-center">
                      {notificationCount > 9 ? "9+" : notificationCount}
                    </span>
                  ) : (
                    ""
                  )}
                </span>
                {isMessageNotification ||
                  (notificationModal && (
                    <MessageNotification
                      unReadListing={unReadListing}
                      setIsMessageNotification={setIsMessageNotification}
                      notificationModal={notificationModal}
                      setNotificationModal={setNotificationModal}
                      notificationList={notificationList}
                      unReadNotification={unReadNotification}
                    />
                  ))}
              </div>
              {/* {userData.is_admin ? (
                ""
              ) : (
                <Link to="/help" className="cursor-pointer flex">
                  <QuestionIcon color="#838383" />
                </Link>
              )} */}
            </div>
            <div className="ondc-header__user relative md:ml-35p">
              <div
                className="ondc-header__userInfo flex items-center cursor-pointer"
                onClick={() => setIsUserDropdown(!isUserDropdown)}
              >
                <div className="rounded-[50%] w-[40px] h-[40px] border-[1px] bg-bgBlue flex items-center justify-center lg:mr-[10px]">
                  {userData?.profile_image_url ? (
                    <img
                      className="w-[40px] h-[40px] rounded-full shrink-0"
                      src={userData?.profile_image_url}
                      alt=""
                    />
                  ) : (
                    <ProfileIcon />
                  )}
                </div>
                <div className="hidden lg:flex">
                  <div className="text-sm whitespace-nowrap overflow-ellipsis overflow-hidden max-w-[200px]">
                    {userInfo?.user?.full_name}
                  </div>
                  <DropDownIcon />
                </div>
              </div>
              {isUserDropdown && (
                <div
                  ref={ref}
                  className="rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[110%] whitespace-nowrap z-10 w-[308px] right-0"
                >
                  {userData.is_admin ? (
                    <div
                      className="px-12p py-10p flex items-center font-normal cursor-pointer rounded-[12px] hover:bg-colorDarkBlue/[0.06]"
                      onClick={() => {
                        setIsUserDropdown(false);
                        navigate("/admin/profile");
                      }}
                    >
                      <ProfileOutline className="mr-8p" /> My Profile
                    </div>
                  ) : (
                    ""
                  )}
                  {!accessMeData?.user?.is_admin &&
                    accessMeData?.user?.requires_organization_selection && (
                      <div
                        className="px-12p py-10p flex items-center font-normal cursor-pointer rounded-[12px] hover:bg-colorDarkBlue/[0.06]"
                        onClick={() => {
                          setIsUserDropdown(false);
                          dispatch(selectOrg(true));
                        }}
                      >
                        <EnableUserIcon />{" "}
                        <span className="ml-8p">Switch Organisation</span>{" "}
                      </div>
                    )}
                  <div
                    className="px-12p py-10p flex items-center font-normal cursor-pointer rounded-[12px] hover:bg-colorDarkBlue/[0.06]"
                    onClick={() => {
                      setIsUserDropdown(false);
                      navigate("/change-password");
                    }}
                  >
                    <ChangePasswordIcon className="mr-8p" /> Change Password{" "}
                  </div>
                  <div
                    className="px-12p py-10p flex items-center font-normal cursor-pointer rounded-[12px] hover:bg-colorDarkBlue/[0.06]"
                    onClick={() => {
                      setIsUserDropdown(false);
                      setProfilePicPopup(true);
                    }}
                  >
                    <ChangeProfileIcon className="mr-8p" /> Edit Profile Picture
                  </div>
                  <div
                    className="px-12p py-10p flex items-center font-normal cursor-pointer rounded-[12px] hover:bg-colorDarkBlue/[0.06]"
                    onClick={() => {
                      setIsUserDropdown(false);
                      navigate("/change-mobile-number");
                    }}
                  >
                    <MobileIcon className="mr-8p" /> Change Mobile Number{" "}
                  </div>
                  <div
                    className="px-12p py-10p flex items-center font-normal cursor-pointer rounded-[12px] hover:bg-colorDarkBlue/[0.06]"
                    onClick={logoutFunc}
                  >
                    <LogoutIcon className="mr-8p" /> Log out
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {userData.is_admin ? (
          ""
        ) : (
          <HeaderNav setChildToParentValue={setChildToParentValue} />
        )}
      </HeaderBox>
      <div
        className={`${userData.is_admin ? "admin-h" : ""} ondc-header-height`}
      ></div>
      {isSelectOrgOpen && <SelectOrgPopUp />}
    </>
  );
};

export default Navigation;
