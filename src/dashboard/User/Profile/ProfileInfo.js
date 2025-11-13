import React, { useContext, useEffect, useState } from "react";
import swal from "sweetalert";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import AddImages from "../../../common/icons/AddImages";
import DefaultImage from "../../../common/icons/DefaultImage";
import EditIcon from "../../../common/icons/EditIcon";
import EditImage from "../../../common/icons/EditImage";
import RightArrowIcon from "../../../common/icons/RightArrowIcon";
import ImageCrop from "../../../common/imageCrop";
import AddRoles from "../../../common/popups/AddRoles";
import ViewRoles from "../../../common/popups/ViewRoles";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const ProfileInfo = ({
  orgNameUpdated,
  updateOrgName,
  getRoleSpecific,
  setIsUpdateRole,
  isUpdateRole,
}) => {
  const permission =
    useContext(PermissionContext)?.accessPermissions?.["manage-profile"];
  const userAccess = +permission?.basicInfo === 1 ? true : false;
  const [addRoles, setAddRoles] = useState(false);
  const [viewRoles, setViewRoles] = useState(false);
  const [nameEditMode, setNameEditMode] = useState(false);
  const [profileDetails, setProfileDetails] = useState({});
  const [companyName, setCompanyName] = useState("");
  const [roles, setRoles] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [profilePopup, setProfilePopup] = useState(false);

  useEffect(() => {
    getDetails();
    getRoles();
  }, [orgNameUpdated]);

  const getDetails = async () => {
    let res = await apiCallPost(URLS.GET_HEADER_INFO, {}, true);
    if (res?.status === 200) {
      setProfileDetails(res?.data?.data);
      setCompanyName(res?.data?.data?.organisation?.name);
    }
  };
  const getRoles = async () => {
    let res = await apiCallPost(URLS.GET_ROLES, {}, true);
    if (res?.status === 200) {
      setRoles(res?.data?.data);
    }
  };

  const setChildToParentValue = (value) => {
    setViewRoles(value);
    setAddRoles(value);
  };

  const handleAddRoles = () => {
    setAddRoles(!addRoles);
    if (!addRoles) {
      document.body.classList.add("overflow-hidden");
    }
  };
  const handleViewRoles = () => {
    setViewRoles(!viewRoles);
    if (!viewRoles) {
      document.body.classList.add("overflow-hidden");
    }
  };

  const addRoleHandler = async (ids) => {
    let res = await apiCallPost(URLS.ADD_ROLES, { role_ids: ids });
    if (res?.status === 200) {
      getDetails();
      getRoles();
      getRoleSpecific();
      setIsUpdateRole(!isUpdateRole);
      setIsSuccess(true);
      setShowMsg(res.data.data.message);
    }
  };

  const companyNameUpdateHandler = async () => {
    if (companyName.trim()) {
      let res = await apiCallPost(URLS.UPDATE_ORGANISATION_NAME, {
        organisation_name: companyName,
      });
      if (res?.status === 200) {
        setNameEditMode(false);
        getDetails();
        getRoles();
        updateOrgName();
      }
    }
  };

  const clickHandler = (role_name) => {
    let link = document.getElementById("RoleSpecific");
    let getTab = document.getElementById(`sec-title-${role_name}`);
    link.click();
    getTab.click();
    setTimeout(() => {
      let getoffSet = getTab.offsetTop;
      window.scrollTo({
        top: getoffSet - 100,
        behavior: "smooth",
      });
    }, 100);
  };

  const removeProfilePic = async () => {
    ToastMessages(
      `Are you sure you want to delete Entity Logo?`,
      "",
      "Remove Entity Logo"
    ).then(async (status) => {
      if (status === true) {
        const formData = new FormData();
        formData.append("organisation_profile_picture", "");
        await fileCallPost(URLS.POST_ORGANISATION_PIC, formData, true);
        getDetails();
      }
    });
  };

  const handleFileChange = async (e) => {
    const file = e;
    try {
      const formData = new FormData();
      formData.append("organisation_profile_picture", file);
      await fileCallPost(URLS.POST_ORGANISATION_PIC, formData, true);
      getDetails();
    } catch (error) {
      swal({
        text: "Not valid file or File size must be less than 50 or equal to 50kb",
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
      {profilePopup ? (
        <ImageCrop
          closePopup={() => setProfilePopup(false)}
          setCroppedImage={(e) => handleFileChange(e)}
          removePic={() => removeProfilePic()}
          title="Upload Entity Logo"
          previousImage={
            profileDetails?.organisation?.organisation_profile_picture_url || ""
          }
        />
      ) : (
        ""
      )}
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite md:flex items-start justify-between md:gap-1">
        <div className="block xs:flex md:flex basis-6/12 gap-2 align-baseline">
          <div className="mb-1 xs:mb-0 w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] relative rounded-full flex flex-shrink-0">
            {profileDetails?.organisation?.organisation_profile_picture_url ? (
              <div className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-[50%] shadow-[0_0px_0px_1px_rgba(0,0,0,0.05)]">
                <img
                  className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-full flex-shrink-0 object-cover"
                  src={
                    profileDetails?.organisation
                      ?.organisation_profile_picture_url
                  }
                  alt=""
                />
              </div>
            ) : (
              <div className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-[50%] ">
                <DefaultImage />
              </div>
            )}
            <span
              onClick={() => setProfilePopup(true)}
              className="cursor-pointer flex align-center justify-center rounded-full w-[34px] h-[34px] absolute right-[-10px] lg:right-[-6px] bottom-10p"
            >
              {profileDetails?.organisation
                ?.organisation_profile_picture_url ? (
                <EditImage width={34} height={34} /> //edit icon add here
              ) : (
                <AddImages width={34} height={34} />
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-middle">
            <div className="mb-8p basis-full font-bold text-base">
              {profileDetails?.organisation?.name ? (
                <div className="flex items-center">
                  <span className="font-bold text-lg md:text-xl text-colorLightBlack overflow-ellipsis overflow-hidden sm:max-w-[170px] lg:max-w-[250px] xl:max-w-[350px]">
                    {nameEditMode ? (
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        autoFocus={true}
                      />
                    ) : (
                      profileDetails?.organisation?.name
                    )}
                  </span>
                  {nameEditMode ? (
                    <span
                      className="ml-14p inline-block cursor-pointer"
                      onClick={companyNameUpdateHandler}
                    >
                      Save
                    </span>
                  ) : (
                    <span
                      className={`ml-14p inline-block ${
                        !userAccess ? "disable" : "cursor-pointer"
                      }`}
                      onClick={() => setNameEditMode(true)}
                    >
                      <EditIcon />
                    </span>
                  )}
                </div>
              ) : null}
            </div>
            <div className="mb-8p text-sm md:text-base basis-full text-colorDarkGrey">
              <span className="inline-flex w-[140px] mr-8p">
                Organization ID:
              </span>
              <span className="font-bold text-colorLightBlack">
                {profileDetails?.organisation?.organisation_id}
              </span>
            </div>

            <div className="mb-8p text-sm md:text-base basis-full text-colorDarkGrey">
              <span className="inline-flex w-[140px] mr-8p">
                Profile Completed:
              </span>
              <span className="text-md text-colorGreen font-bold">
                {profileDetails?.organisation?.profile_completeness_score}%
              </span>
            </div>
            <div className="mb-8p text-sm md:text-base basis-full text-colorDarkGrey">
              <span className="inline-flex w-[140px] mr-8p">
                Network Status:
              </span>
              <span
                className={getStagingColor(
                  profileDetails?.organisation?.network_status
                )}
              >
                {profileDetails?.organisation?.network_status}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap basis-6/12 mt-[18px] sm:m-0">
          <div className="flex justify-between bg-colorDarkBlue/[6%] w-full py-[7px] gap-8p rounded px-12p items-center">
            {viewRoles && (
              <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
            )}
            <div className="text-colorGrey font-bold text-sm relative">
              Subscribed Roles{" "}
              <span
                className="text-colorDarkBlue font-bold text-sm cursor-pointer block sm:inline-flex"
                onClick={handleViewRoles}
              >
                View All Roles
              </span>
              {viewRoles && (
                <ViewRoles
                  setChildToParentValue={setChildToParentValue}
                  viewRoles={viewRoles}
                  roles={profileDetails?.selected_roles}
                />
              )}
            </div>
            {addRoles && (
              <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
            )}
            <div>
              {permission?.addRole == 1 ? (
                <span
                  className={`text-colorDarkBlue font-bold text-sm cursor-pointer ${
                    roles.length ? "" : "disable"
                  }`}
                  onClick={() => (roles.length ? handleAddRoles() : null)}
                >
                  Add Roles
                </span>
              ) : null}

              {addRoles && (
                <AddRoles
                  setChildToParentValue={setChildToParentValue}
                  addRoles={addRoles}
                  roles={roles}
                  addRoleHandler={addRoleHandler}
                />
              )}
            </div>
          </div>
          <div className="w-full overflow-auto max-h-[123px]">
            {profileDetails?.selected_roles?.map((item, index) => (
              <div
                key={index}
                onClick={() => clickHandler(item.role_name)}
                style={{ cursor: "pointer" }}
                className="w-full py-10p px-12p text-sm font-normal leading-20p flex justify-between text-colorDarkGrey border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0"
              >
                {item.role_name}
                <span>
                  <RightArrowIcon color="#00aeef" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading="Added successfully"
        />
      )}
    </>
  );
};

export default ProfileInfo;
