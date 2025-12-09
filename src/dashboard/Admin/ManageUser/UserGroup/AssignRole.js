import { useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";

const AssignRole = ({ setChildToParentValue, setIsSuccess }) => {
  const initialAssignRole = {
    name: "",
    email: "",
    status: { label: "active", value: "1" },
    role: { label: "Super Admin", value: "1" },
  };

  const [addAssignRoleData, setAddAssignRoleData] = useState(initialAssignRole);
  const [error, setError] = useState(false);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  const changeHandler = (name, value) => {
    setAddAssignRoleData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const submitHandler = async () => {
    const payload = {
      name: addAssignRoleData?.name,
      email: addAssignRoleData?.email,
      status: addAssignRoleData?.status?.value,
      role: addAssignRoleData?.role,
    };
    const res = await apiCallPost(URLS?.POST_CATEGORY_CREATE, payload);
    if (res?.status === 200) {
      handleClosePopup();
      setIsSuccess(true);
      setError(false);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Assign Role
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
                label="Name"
                name="name"
                validationType="name"
                value={addAssignRoleData.name}
                onChange={(e) => changeHandler("name", e.target.value)}
                errorMessage="Please enter value for Name"
                required={true}
              />
              <TextInput
                label="Email"
                name="email"
                type="email"
                validationType="email"
                value={addAssignRoleData.email}
                onChange={(e) => changeHandler("email", e.target.value)}
                required={true}
                error={error}
                errorMessage="Please enter value for Email."
              />
              <DropdownInput
               title="Status"
                name="status"
                placeholder="Status"
                value={addAssignRoleData?.status}
                required
                className=""
                onChange={(selectedOption) => {
                  changeHandler("status", {
                    label: selectedOption.label,
                    value: selectedOption.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select value for Status."
              />
              <DropdownInput
               title="role"
                name="role"
                placeholder="Role"
                value={addAssignRoleData.role}
                className=""
                onChange={(selectedOption) => {
                  changeHandler("role", {
                    label: selectedOption.label,
                    value: selectedOption.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={false}
              />
            </div>
          </div>
          <div className="p-24p pt-0 grid gap-24p">
            <SubmitBtn
              type="submit"
              name="Submit"
              onClickFunc={() => submitHandler()}
              className={`${
                (!addAssignRoleData?.name?.trim() ||
                  !addAssignRoleData?.status?.label) &&
                "disable"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignRole;
