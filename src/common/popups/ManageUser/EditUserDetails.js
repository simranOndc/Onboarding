import { useEffect, useState } from "react";
import {
  emailPattern,
  isEmpty,
  ISSUE_RESOLUTION_HUB,
  isValidMob,
  numberPattern,
  USER_TYPE,
} from "../../../utils/common";
import TextInput from "../../FormsFields/TextInput/TextInput";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";
import DropdownInput from "../../FormsFields/DropdownInput";

// Initial data for user details
const initialAddData = {
  first_name: "",
  last_name: "",
  email: "",
  mobile: "",
  is_representative_user: false,
  is_issue_manager: false,
};

// Component to edit user details
const EditUserDetails = ({
  setEditUserDetailsPopUp,
  selectedUser,
  editSubmitHandler,
}) => {
  // State variables for managing form data and error handling
  const [addInputsData, setAddInputsData] = useState(initialAddData);
  const permissions = selectedUser?.edit_permissions;

  // Effect to set initial data for user details
  useEffect(() => {
    let temp = {};
    if (selectedUser) {
      let issueHub = [];
      temp["user_type"] = USER_TYPE?.find(
        (item) => item?.value == selectedUser?.user_type
      );
      if (selectedUser.is_ondc_issue_manager == 1) {
        issueHub.push({ value: "ondc_issues", label: "ONDC Issues" });
      }
      if (selectedUser.is_np_issue_manager == 1) {
        issueHub.push({
          value: "participant_issues",
          label: "Participant Issues",
        });
      }
      if (selectedUser.is_dc_issue_manager == 1) {
        issueHub.push({
          value: "direct_customer_issues",
          label: "Direct Customer Issues",
        });
      }
      temp["issue_resolution_hub"] = issueHub;
    }

    setAddInputsData({
      last_name: selectedUser.last_name,
      first_name: selectedUser.first_name,
      email: selectedUser.email,
      mobile: selectedUser?.mobile?.replace(/^\+91/, "").trim(),
      ...temp,
    });
  }, [selectedUser]);

  // Function to handle user input for user details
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

  // Function to handle closing of popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setEditUserDetailsPopUp(false);
  };

  //  Function to handle form submission
  const saveHandler = () => {
    const error = validate();
    if (!error) {
      editSubmitHandler(addInputsData);
    }
  };

  // Function to validate form data
  const validate = () => {
    let errorPresent = false;
    if (
      !addInputsData.first_name?.trim() ||
      !addInputsData.last_name?.trim() ||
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
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Edit User Details
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                className=""
                label="First Name "
                name="first_name"
                validationType="name"
                value={addInputsData?.first_name}
                onChange={(e) => handleChange(e)}
                errorMessage="Please enter valid first name"
                required={true}
                disable={!permissions.first_name}
              />
              <TextInput
                className=""
                label="Last Name "
                name="last_name"
                validationType="name"
                value={addInputsData?.last_name}
                onChange={(e) => handleChange(e)}
                errorMessage="Please enter valid last name"
                required={true}
                disable={!permissions.last_name}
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
                disable={!permissions.mobile}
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
                disable={!permissions.email}
                required={true}
              />
              <DropdownInput
                title="User Type"
                name="user_type"
                placeholder="User Type"
                value={addInputsData?.user_type}
                options={USER_TYPE}
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "user_type")
                }
                validateSelf={false}
                isDisabled={!permissions.user_type}
              />
              <DropdownInput
                title="Issue Resolution Hub"
                name="issue_resolution_hub"
                placeholder="Issue Resolution Hub"
                value={addInputsData?.issue_resolution_hub}
                options={ISSUE_RESOLUTION_HUB}
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "issue_resolution_hub")
                }
                className={` ${
                  addInputsData?.user_type?.value == 1 ||
                  !permissions.is_issue_manager
                    ? "disable"
                    : ""
                }`}
                isDisabled={
                  addInputsData?.user_type?.value == 1 ||
                  !permissions.is_issue_manager
                    ? true
                    : false
                }
                required={addInputsData?.user_type?.value == 3 ? true : false}
                validateSelf={
                  addInputsData?.user_type?.value == 3 ? true : false
                }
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
          <div className="p-24p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              name="Submit"
              onClickFunc={saveHandler}
              className={`!${validate() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserDetails;
