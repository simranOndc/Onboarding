import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { emailPattern, isValidMob, numberPattern } from "../../../utils/common";
import CheckboxInput from "../../FormsFields/CheckboxInput/CheckboxInput";
import TextInput from "../../FormsFields/TextInput/TextInput";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";

// Initial data for user details
const initialAddData = {
  first_name: "",
  last_name: "",
  email: "",
  mobile: "",
  is_representative_user: false,
};

// Component to edit user details
const EditUserDetails = ({
  setEditUserDetailsPopUp,
  selectedUser,
  editSubmitHandler,
}) => {
  // State variables for managing form data and error handling
  const [addInputsData, setAddInputsData] = useState(initialAddData);
  const userData = useSelector((state) => state.userDetails.user);

  // Effect to set initial data for user details
  useEffect(() => {
    setAddInputsData({
      ...selectedUser,
      last_name: selectedUser.last_name,
      first_name: selectedUser.first_name,
      is_representative_user: selectedUser.is_representative,
    });
  }, [selectedUser]);

  // Function to handle user input for user details
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddInputsData({
      ...addInputsData,
      [name]: value,
    });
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
    let canNotEdit = userData.is_representative
      ? !selectedUser.can_edit_user_inputs &&
        !selectedUser.can_edit_representative_flag
      : !selectedUser.can_edit_user_inputs;
    if (
      !addInputsData.first_name?.trim() ||
      !addInputsData.last_name?.trim() ||
      !isValidMob(addInputsData.mobile) ||
      !emailPattern.test(addInputsData.email) ||
      canNotEdit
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
                disable={!selectedUser.can_edit_user_inputs}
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
                disable={!selectedUser.can_edit_user_inputs}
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
                disable={!selectedUser.can_edit_user_inputs}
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
                disable={true}
                required={true}
              />
            </div>
            {userData.is_representative && (
              <CheckboxInput
                className={`${
                  !selectedUser.can_edit_representative_flag && "disable"
                } flex cursor-pointer text-sm form-check-input mb-0 mt-[9px]`}
                name="rememberMeEdit"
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
            )}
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
              className={`${validate() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserDetails;
