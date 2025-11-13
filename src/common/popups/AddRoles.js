import React, { useContext, useState } from "react";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";
import { isEmpty } from "../../utils/common";
import CheckboxInput from "../FormsFields/CheckboxInput/CheckboxInput";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const AddRoles = (props) => {
  const [checkedRoles, setCheckedRoles] = useState([]); // State variables for managing form data and error handling

  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-profile"]
      ?.addRole; // Function to handle closing of popup
  const isAddRole = +accessPermissions === 1 ? false : true; // Function to handle closing of popup

  // Function to handle closing of popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    props.setChildToParentValue(false);
  };

  // Function to handle form submission
  const saveHandler = () => {
    handleClosePopup();
    props.addRoleHandler(checkedRoles);
  };

  // Function to handle checkbox selection
  const checkedHandler = (e) => {
    let checkedValues = [...checkedRoles];
    if (e.target.checked) {
      checkedValues.push(Number(e.target.value));
    } else {
      const val = checkedValues.filter((item) => item != e.target.value);
      checkedValues = val;
    }
    setCheckedRoles(checkedValues); // Setting checked values
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] flex">
      <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[90%] md:max-w-[534px] m-auto flex items-center max-h-[92%] min-w-[300px] md:min-w-[514px]">
        <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg whitespace-normal">
          <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
            <div className="font-bold text-xl text-color[#252C32]">
              Select Role{" "}
              <span className="text-xs text-colorDarkGrey font-normal block">
                Select your preferred role(s)
              </span>
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p overflow-y-auto relative max-h-[calc(100vh-300px)]">
            {props?.roles?.map((item, key) => (
              <CheckboxInput
                key={key}
                className="flex cursor-pointer text-sm form-check-input mb-1"
                name={`reolesCheck${item.role_id}`}
                label={item.role_name}
                value={item.role_id}
                checked={checkedRoles.includes(item.role_id)}
                onChange={checkedHandler}
              />
            ))}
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
              name="Add Role"
              className={(isAddRole || isEmpty(checkedRoles)) && "disable"}
              onClickFunc={saveHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRoles;
