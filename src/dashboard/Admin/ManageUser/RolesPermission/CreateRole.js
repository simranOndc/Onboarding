import React, { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import SubmitBtn from "../../../../common/submitBtn/index";
import BackIcon from "../../../../common/icons/BackIcon";
import FillAngleArrowWcircleIcon from "../../../../common/icons/FillAngleArrowWcircleIcon";
import DownOutlineArrow from "../../../../common/icons/DownOutlineArrow";
import { CheckBoxPartial } from "./styled";
import CheckboxPartialIcon from "../../../../common/icons/CheckboxPartialIcon";
import { ToastMessages } from "../../../../common/ToastMessages";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import CommonPopup from "../../../../common/popup";

const statusOptions = [
  { label: "Active", value: "1" },
  { label: "Inactive", value: "0" },
];
const CreateRole = ({
  closePopup,
  getListing,
  editID,
  setIsSuccess,
  setShowMsg,
}) => {
  const [permissionsData, setPermissionsData] = useState({});
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [successPopup, setSuccessPopup] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const payload = {};
    if (editID) {
      payload.id = editID;
    }
    const res = await apiCallPost(
      editID
        ? URLS.ADMIN_USER_EDIT_ROLE_META
        : URLS.ADMIN_USER_CREATE_ROLE_META,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      const status = res?.data?.data?.status;
      setPermissionsData({
        ...res?.data?.data,
        status: editID ? statusOptions.find((x) => +x.value === +status) : "",
      });
    }
  };

  const expandRow = (index) => {
    setExpandedIndex(index === expandedIndex ? "" : index);
  };

  const handleChange = (e, fieldName, parentIndex, childIndex) => {
    e.preventDefault();
    const _permissionData = JSON.parse(JSON.stringify(permissionsData));
    const selectedData =
      childIndex !== undefined
        ? _permissionData.permissions[parentIndex].modules[childIndex]
        : _permissionData.permissions[parentIndex];
    if (
      fieldName === "view" &&
      (selectedData["edit"] || selectedData["delete"]) &&
      selectedData["view"] === 1
    ) {
      return;
    }
    if (
      fieldName === "edit" &&
      selectedData["delete"] &&
      selectedData["edit"] === 1
    ) {
      return;
    }

    selectedData[fieldName] = selectedData[fieldName] === 1 ? 0 : 1;
    if (fieldName === "delete") {
      selectedData["view"] = selectedData[fieldName];
      selectedData["edit"] = selectedData[fieldName];
    } else if (fieldName === "edit") {
      selectedData["view"] = selectedData[fieldName];
    }
    if (childIndex === undefined) {
      //setting children value based on parent
      selectedData?.modules?.forEach((data) => {
        data[fieldName] = selectedData[fieldName];
        if (fieldName === "delete") {
          data["edit"] = data[fieldName];
          data["view"] = data[fieldName];
        } else if (fieldName === "edit") {
          data["view"] = data[fieldName];
        }
      });
    } else {
      //setting parent value based on child
      const parentData = _permissionData.permissions[parentIndex];
      let totalCount = 0,
        checkCount = 0,
        unCheckCount = 0;

      parentData?.modules?.forEach((data) => {
        if (data?.parent_id) return;
        totalCount = totalCount + 1;
        if (data[fieldName] === 1) {
          checkCount = checkCount + 1;
        } else {
          unCheckCount = unCheckCount + 1;
        }
      });
      if (totalCount === checkCount) {
        parentData[fieldName] = 1;
      } else if (totalCount === unCheckCount) {
        parentData[fieldName] = 0;
      } else {
        parentData[fieldName] = 2;
      }
      if (fieldName === "delete") {
        parentData["edit"] = parentData[fieldName];
        parentData["view"] = parentData[fieldName];
      } else if (fieldName === "edit") {
        parentData["view"] = parentData[fieldName];
      }
    }
    setPermissionsData(_permissionData);
  };

  const checkPermissionError = () => {
    let error = true;
    const _permissionData = JSON.parse(JSON.stringify(permissionsData));
    _permissionData?.permissions.forEach((data) => {
      data?.modules?.forEach((d) => {
        if (d.view || d.edit) {
          error = false;
        }
      });
    });
    return error;
  };

  const checkDisable = () => {
    return !permissionsData?.role_name || !permissionsData?.status?.value;
  };

  const submitHandler = () => {
    if (checkPermissionError()) {
      ToastMessages(
        `Please select atleast one permission to proceed.`,
        true,
        "Permission"
      );
      return;
    }
    if (permissionsData?.status?.value === "0") {
      ToastMessages(
        `Are you sure you want to mark this role as inactive? Marking the role as inactive will set the user permissions to default.`,
        "",
        "Confirmation",
        "Cancel",
        "Confirm"
      ).then((status) => {
        if (status) {
          callSubmitAPI();
        }
      });
    } else {
      callSubmitAPI();
    }
  };
  const callSubmitAPI = async () => {
    const payload = {
      ...permissionsData,
      status: +permissionsData?.status?.value,
    };
    if (editID) {
      payload.admin_role_id = editID;
    }
    const res = await apiCallPost(URLS.ADMIN_USER__CREATE_ROLE, payload, true);
    if (res?.status === 200 && res?.data?.data) {
      await getListing();
      if (editID) {
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message);
        closePopup();
      } else {
        setSuccessPopup(true);
      }
    }
  };
  return (
    <>
      <div className="flex items-center font-bold text-xl leading-30p text-colorLightBlack mb-1">
        <span className=" shrink-0 cursor-pointer mr-8p" onClick={closePopup}>
          <BackIcon />
        </span>
        {editID ? "Edit" : "Create"} User Role
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center font-bold text-base text-colorLightBlack mb-1">
          {editID ? "Edit" : "Add New"} Role
        </div>

        <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
          <TextInput
            className=""
            label="Role Name"
            name="role_name"
            validationType="text"
            required={true}
            value={permissionsData?.role_name}
            onChange={(e) =>
              setPermissionsData({
                ...permissionsData,
                role_name: e.target.value,
              })
            }
            errorMessage="Please enter valid role name"
            maxLength={500}
          />
          <DropdownInput
            name="status"
            placeholder="Status"
            value={permissionsData.status}
            options={statusOptions}
            required={true}
            className=""
            onChange={(selectedOption) =>
              setPermissionsData({
                ...permissionsData,
                status: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
            errorMessage="Please select valid status"
          />
        </div>

        <div className="text-normal color-colorLightBlack font-bold mb-1">
          Map Permissions
        </div>
        {permissionsData?.permissions?.map((permission, index) => {
          const isExpanded = index === expandedIndex;
          const unHiddenList = permission?.modules?.filter(
            (item) => !item?.parent_id
          );
          return (
            <div
              key={permission?.module_name}
              className={`permission-row rounded-[8px] border overflow-hidden ${
                isExpanded && "border-bgDarkBlue/40"
              }`}
            >
              <div className="px-12p py-[9px] text-sm text-colorLightBlack bg-colorGreyLight/40 font-bold flex justify-between items-center">
                {permission?.module_name}
                <div className="flex gap-1 lg:gap-24p">
                  <CheckBoxPartial
                    onClick={(e) => {
                      if (permission?.disable === 1) return;
                      handleChange(e, "view", index);
                    }}
                    className={`${
                      permission?.disable === 1 && "disable"
                    } cursor-pointer min-w-[28px] text-center text-xs color-colorDarkGrey relative partial-selected`}
                  >
                    <CheckboxInput
                      className="flex text-xs font-bold mb-0"
                      name="viewAll"
                      label="View All"
                      checked={permission?.view === 1}
                    />
                    {permission?.view === 2 ? (
                      <CheckboxPartialIcon
                        width="24"
                        height="24"
                        className="gray-mark"
                      />
                    ) : (
                      ""
                    )}
                  </CheckBoxPartial>
                  <CheckBoxPartial
                    onClick={(e) => {
                      if (permission?.disable === 1) return;
                      handleChange(e, "edit", index);
                    }}
                    className={`${
                      permission?.disable === 1 && "disable"
                    } cursor-pointer min-w-[28px] text-center text-xs color-colorDarkGrey relative partial-selected`}
                  >
                    <CheckboxInput
                      className="flex text-xs font-bold mb-0"
                      name="editAll"
                      label="Edit All"
                      checked={permission?.edit === 1}
                    />
                    {permission?.edit === 2 ? (
                      <CheckboxPartialIcon
                        width="24"
                        height="24"
                        className="gray-mark"
                      />
                    ) : (
                      ""
                    )}
                  </CheckBoxPartial>
                  <CheckBoxPartial
                    onClick={(e) => {
                      if (permission?.disable === 1) return;
                      handleChange(e, "delete", index);
                    }}
                    className={`${
                      permission?.disable === 1 && "disable"
                    } cursor-pointer min-w-[28px] text-center text-xs color-colorDarkGrey relative partial-selected`}
                  >
                    <CheckboxInput
                      className="flex text-xs font-bold mb-0"
                      name="deleteAll"
                      label="Delete All"
                      checked={permission?.delete === 1}
                    />
                    {permission?.delete === 2 ? (
                      <CheckboxPartialIcon
                        width="24"
                        height="24"
                        className="gray-mark"
                      />
                    ) : (
                      ""
                    )}
                  </CheckBoxPartial>
                  <div
                    className="cursor-pointer"
                    onClick={() => expandRow(index)}
                  >
                    {/* icon change when close */}
                    {isExpanded ? (
                      <FillAngleArrowWcircleIcon />
                    ) : (
                      <DownOutlineArrow />
                    )}
                  </div>
                </div>
              </div>
              <div className={`px-1 py-12p ${!isExpanded && "hidden"}`}>
                <div className="sm:grid md:grid-cols-2 sm:gap-x-1">
                  <div className="mb-6p px-12p py-4p rounded-[4px] bg-colorGreyLight/40 text-xs color-colorDarkGrey flex justify-between items-center">
                    Permissions
                    <div className="flex gap-8p">
                      <div className="min-w-[28px] text-center">View</div>
                      <div className="min-w-[28px] text-center">Edit</div>
                      <div className="min-w-[28px] text-center">Delete</div>
                    </div>
                  </div>
                  {unHiddenList?.length > 1 ? (
                    <div className="mb-6p px-12p py-4p rounded-[4px] bg-colorGreyLight/40 text-xs color-colorDarkGrey justify-between items-center hidden md:flex">
                      Permissions
                      <div className="flex gap-8p">
                        <div className="min-w-[28px] text-center">View</div>
                        <div className="min-w-[28px] text-center">Edit</div>
                        <div className="min-w-[28px] text-center">Delete</div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <div className="sm:grid md:grid-cols-2 sm:gap-x-1">
                  {permission?.modules?.map((data, childIndex) => {
                    return (
                      !data?.parent_id && (
                        <div
                          key={data.id}
                          className="px-12p py-[9px] rounded-[4px] text-xs color-colorDarkGrey font-bold flex justify-between items-center border border-colorGreyLight"
                        >
                          {data?.module_name}
                          <div className="flex gap-8p">
                            <div
                              className="min-w-[28px] text-center"
                              onClick={(e) => {
                                if (permission?.disable === 1) return;
                                handleChange(e, "view", index, childIndex);
                              }}
                            >
                              <CheckboxInput
                                className={`${
                                  permission?.disable === 1 && "disable"
                                } w-24p h-24p mb-0 mx-auto`}
                                name={`checkbox_1`}
                                checked={data.view === 1}
                              />
                            </div>
                            <div
                              className="min-w-[28px] text-center"
                              onClick={(e) => {
                                if (permission?.disable === 1) return;
                                handleChange(e, "edit", index, childIndex);
                              }}
                            >
                              <CheckboxInput
                                className={`${
                                  permission?.disable === 1 && "disable"
                                } w-24p h-24p mb-0 mx-auto`}
                                name={`checkbox_1`}
                                checked={data.edit === 1}
                              />
                            </div>
                            <div
                              className="min-w-[28px] text-center"
                              onClick={(e) => {
                                if (permission?.disable === 1) return;
                                handleChange(e, "delete", index, childIndex);
                              }}
                            >
                              <CheckboxInput
                                className={`${
                                  permission?.disable === 1 && "disable"
                                } w-24p h-24p mb-0 mx-auto`}
                                name={`checkbox_1`}
                                checked={data.delete === 1}
                              />
                            </div>
                          </div>
                        </div>
                      )
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
        <div className="mt-24p sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
          <SubmitBtn
            type="submit"
            name="Submit"
            onClickFunc={() => submitHandler()}
            className={`${checkDisable() && "disable"}`}
          />
        </div>
      </div>
      {successPopup && (
        <CommonPopup
          title={`Role ${editID ? "Updated" : "Created"}`}
          setShowInfo={() => {
            closePopup();
          }}
          descriptionClass="justify-center flex text-center"
          submitBtn={true}
        >
          <div className="w-full">
            <div className="text-center mb-1">
              <img
                className="w-[80px] md:w-[120px]"
                src="/img/check-mark-verified.gif"
                alt=""
              />
            </div>
            <div>
              Role has been successfully {editID ? "updated" : "created"}.
            </div>
          </div>
        </CommonPopup>
      )}
    </>
  );
};

export default CreateRole;
