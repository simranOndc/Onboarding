import { useContext } from "react";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import {
  emailPattern,
  isEmpty,
  ISSUE_RESOLUTION_HUB,
  isValidMob,
  numberPattern,
  USER_TYPE,
} from "../../../utils/common";
import DropdownInput from "../../../common/FormsFields/DropdownInput";

const AddUsers = ({ addUser, addInputsData, setAddInputsData }) => {
  // Access the permission context to check if the current user has the 'addUser' permission for managing users
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.addUser;

  // If the user has permission, isAddUser will be false, otherwise true (to disable form if not allowed)
  const isAddUser = +accessPermissions === 1 ? false : true;

  // Get current user data from the Redux store

  // Function to handle input changes, updates the state based on input field name and value
  const handleChange = (e, dropDownName = "") => {
    if (dropDownName) {
      let temp;
      if ([1, 3]?.includes(e.value)) {
        temp = {
          ...addInputsData,
          [dropDownName]: e,
          ["issue_resolution_hub"]: ISSUE_RESOLUTION_HUB,
        };
      } else if (e.value == 2) {
        temp = {
          ...addInputsData,
          [dropDownName]: e,
          ["issue_resolution_hub"]: [],
        };
      } else {
        temp = {
          ...addInputsData,
          [dropDownName]: e,
        };
      }
      setAddInputsData(temp);
    } else {
      const name = e.target.name;
      const value = e.target.value;
      setAddInputsData({
        ...addInputsData,
        [name]: value,
      });
    }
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
    if (
      addInputsData?.user_type?.value == 3 &&
      isEmpty(addInputsData?.issue_resolution_hub)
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
        <div className="flex mb-24p">
          <DropdownInput
            title="User Type"
            name="user_type"
            placeholder="User Type"
            value={addInputsData?.user_type}
            options={USER_TYPE}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "user_type")
            }
            className="w-full"
            validateSelf={false}
          />
        </div>
        <div className="flex items-center mb-24p">
          <DropdownInput
            title="Issue Resolution Hub"
            name="issue_resolution_hub"
            placeholder="Issue Resolution Hub"
            value={addInputsData?.issue_resolution_hub}
            options={ISSUE_RESOLUTION_HUB}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "issue_resolution_hub")
            }
            className={`w-full ${
              addInputsData?.user_type?.value == 1 ? "disable" : ""
            }`}
            isDisabled={addInputsData?.user_type?.value == 1 ? true : false}
            required={addInputsData?.user_type?.value == 3 ? true : false}
            validateSelf={addInputsData?.user_type?.value == 3 ? true : false}
            errorMessage={
              addInputsData?.user_type?.value == 3
                ? "Please select valid Issue Resolution Hub"
                : ""
            }
            isMulti={true}
            chips={true}
          />
        </div>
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
