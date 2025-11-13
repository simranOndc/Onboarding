import React, { useContext } from "react";
import { useSelector } from "react-redux";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { emailPattern, isValidMob, numberPattern } from "../../../utils/common";

const AddUsers = ({ addUser, addInputsData, setAddInputsData }) => {
  // Access the permission context to check if the current user has the 'addUser' permission for managing users
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.addUser;

  // If the user has permission, isAddUser will be false, otherwise true (to disable form if not allowed)
  const isAddUser = +accessPermissions === 1 ? false : true;

  // Get current user data from the Redux store
  const userData = useSelector((state) => state.userDetails.user);

  // Function to handle input changes, updates the state based on input field name and value
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddInputsData({
      ...addInputsData,
      [name]: value,
    });
  };

  // Validation function for checking mandatory fields and valid formats (mobile and email)
  const validate = () => {
    let errorPresent = false;
    if (
      !addInputsData?.first_name?.trim() ||
      !addInputsData?.last_name?.trim() ||
      !isValidMob(addInputsData.mobile) ||
      !emailPattern.test(addInputsData.email)
    ) {
      errorPresent = true;
    }
    return errorPresent;
  };

  return (
    <>
      <div className="flex justify-between mb-[20px] font-bold text-base text-colorLightBlack">
        Add User
      </div>
      <div className=" grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        <TextInput
          className=""
          label="First Name "
          name="first_name"
          validationType="name"
          value={addInputsData?.first_name}
          onChange={(e) => {
            handleChange(e);
          }}
          errorMessage="Please enter valid first name"
          required={true}
        />
        <TextInput
          className=""
          label="Last Name "
          name="last_name"
          validationType="name"
          value={addInputsData?.last_name}
          onChange={(e) => {
            handleChange(e);
          }}
          errorMessage="Please enter valid last name"
          required={true}
        />
        <TextInput
          label="Email Address "
          name="email"
          validationType="email"
          value={addInputsData?.email}
          onChange={(e) => {
            handleChange(e);
          }}
          errorMessage="Please enter valid mail"
          className=""
          required={true}
        />
        <TextInput
          type="text"
          label="Mobile Number "
          name="mobile"
          validationType="mobile"
          value={addInputsData?.mobile}
          onChange={(e) => {
            if (
              e.target?.value?.length > 10 ||
              !numberPattern.test(e.target?.value)
            )
              return;
            handleChange(e);
          }}
          errorMessage="Please enter valid Mobile Number"
          required={true}
        />
        {userData.is_representative && (
          <div className="flex items-center mb-24p">
            <CheckboxInput
              className="cursor-pointer text-sm form-check-input mb-0"
              name="rememberMe"
              label="Adding this user as Representative?"
              checked={addInputsData?.is_representative_user}
              onChange={() => {
                setAddInputsData({
                  ...addInputsData,
                  is_representative_user:
                    !addInputsData?.is_representative_user,
                });
              }}
            />
          </div>
        )}
      </div>
      <div className="grid gap-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        <SubmitBtn
          type="button"
          name="Submit"
          className={`${(validate() || isAddUser) && "disable"}`}
          onClickFunc={() => addUser(addInputsData)}
        />
      </div>
    </>
  );
};

export default AddUsers;
