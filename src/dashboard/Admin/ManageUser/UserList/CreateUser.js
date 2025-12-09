import { useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import { emailPattern } from "../../../../utils/common";

const CreateUser = ({
  setChildToParentValue,
  getUserList,
  selectedUser,
  setShowMsg,
  setIsSuccess,
  dropdownStatusOption,
  dropdownUserRoleOption,
  setIsCreateUserPopup,
}) => {
  const isEdit = selectedUser?.first_name;
  const initialCreateUser = {
    first_name: isEdit ? selectedUser?.first_name : "",
    last_name: isEdit ? selectedUser?.last_name : "",
    email: isEdit ? selectedUser?.email : "",
    status: isEdit
      ? {
          label: selectedUser?.status_text,
          value: selectedUser?.status.toString(),
        }
      : { label: "Active", value: 1 },
    admin_role_id: isEdit
      ? {
          label: selectedUser?.admin_role_name,
          value: selectedUser?.admin_role_id,
        }
      : { label: "Default", value: 2 },
  };
  const [addCreateUserData, setAddCreateUserData] = useState(initialCreateUser);
  const [error, setError] = useState(false);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setIsCreateUserPopup(false);
  };

  const checkErrors = () => {
    let localErr;
    if (
      !addCreateUserData?.first_name ||
      !addCreateUserData?.last_name ||
      !addCreateUserData?.status ||
      !emailPattern?.test(addCreateUserData.email)
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  const changeHandler = (name, value) => {
    setAddCreateUserData({ ...addCreateUserData, [name]: value });
  };

  const submitHandler = async () => {
    const Err = checkErrors();
    if (!Err) {
      const payload = {
        first_name: addCreateUserData?.first_name,
        last_name: addCreateUserData?.last_name,
        email: addCreateUserData?.email,
        status: addCreateUserData?.status?.value,
        admin_role_id: addCreateUserData?.admin_role_id?.value,
      };
      if (isEdit) {
        payload.user_id = selectedUser?.user_id;
      }
      let apiUrl = isEdit ? URLS?.ADMIN_USER_UPDATE : URLS?.ADMIN_MANAGE_USER;
      const res = await apiCallPost(apiUrl, payload);
      if (res?.status === 200) {
        getUserList();
        handleClosePopup();
        setAddCreateUserData(initialCreateUser);
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message);
        setError(false);
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {isEdit ? "Edit User" : "Add User"}
            </div>
            <div className="flex">
              <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                label="First Name"
                name="first_name"
                validationType="text"
                value={addCreateUserData?.first_name}
                onChange={(e) => changeHandler("first_name", e.target.value)}
                errorMessage="Please enter valid first name"
                required={true}
              />
              <TextInput
                label="Last Name"
                name="last_name"
                validationType="text"
                value={addCreateUserData?.last_name}
                onChange={(e) => changeHandler("last_name", e.target.value)}
                errorMessage="Please enter valid last name"
                required={true}
              />
              <TextInput
                label="Email"
                name="email"
                className={isEdit ? "disable" : ""}
                validationType="email"
                value={addCreateUserData?.email}
                onChange={(e) => changeHandler("email", e.target.value)}
                errorMessage="Please enter valid mail"
                required={true}
              />
              {isEdit ? (
                <DropdownInput
                title="Status"
                  name="status"
                  placeholder="Status"
                  value={addCreateUserData?.status}
                  options={dropdownStatusOption}
                  required={true}
                  className="employeeDropdown"
                  onChange={(selectedOption) =>
                    changeHandler("status", selectedOption)
                  }
                  validationType="dropDown"
                  validateSelf={true}
                  error={error}
                  errorMessage="Please select value for Status."
                />
              ) : (
                <TextInput
                  label="Status"
                  name="status"
                  className={"disable"}
                  validationType="name"
                  value={addCreateUserData?.status?.label}
                  required={true}
                />
              )}

              {isEdit ? (
                <DropdownInput
                  title="User Role"
                  name="admin_role_id"
                  placeholder="User Role"
                  value={addCreateUserData?.admin_role_id}
                  options={dropdownUserRoleOption}
                  required
                  onChange={(selectedOption) =>
                    changeHandler("admin_role_id", selectedOption)
                  }
                  validationType="dropDown"
                  validateSelf={true}
                  error={error}
                  errorMessage="Please select value for User Role."
                />
              ) : (
                <TextInput
                  label="User Role"
                  name="admin_role_id"
                  className={"disable"}
                  validationType="name"
                  value={addCreateUserData?.admin_role_id?.label}
                  required={true}
                />
              )}
            </div>
          </div>
          <div className="p-24p pt-0 flex justify-center gap-24p">
            <SubmitBtn
              type="submit"
              name={`${isEdit ? "Update" : "Add New User"}`}
              onClickFunc={() => submitHandler()}
              className={` min-w-[275px] ${checkErrors() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;
