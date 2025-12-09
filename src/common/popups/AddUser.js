import { useContext, useEffect, useState } from "react";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../utils/api";
import { checkValidation } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import { ToastSucessMsg } from "../ToastMessages";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

// Initial state for add user form
const initialAddUser = {
  fname: "",
  lname: "",
  mobile: "",
  email: "",
  selectVertical: { label: "", value: "" },
};
// Component to add user
const AddUser = (props) => {
  const {
    rowList,
    getInnerTableData = () => {},
    setUserSearch = () => {},
    getUsers = () => {},
  } = props;
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.addUser; // Access permission for adding user
  const isAddUser = +accessPermissions === 1 ? false : true; // Check if user has permission to add user
  const [addUserData, setAddUserData] = useState(initialAddUser); // State variable for managing form data
  const [verticalOption, setVerticalOption] = useState([]); // State variable for managing vertical options
  const [showMsg, setShowMsg] = useState(""); // State variable for managing success message
  const [isSuccess, setIsSuccess] = useState(false); // State variable for managing success message
  const [localError, setLocalError] = useState(true); // State variable for managing form errors

  // Function to check for errors in form fields
  const checkError = (valType, val, temp) => {
    let err = true;
    if (
      temp.fname === "" ||
      temp.lname === "" ||
      temp.mobile === "" ||
      temp.email === "" ||
      temp.selectVertical.value === "" ||
      checkValidation(valType, val)
    ) {
      err = true;
      return err;
    } else {
      err = false;
      return err;
    }
  };

  // Function to fetch vertical options
  const callMetaAPI = async () => {
    if (verticalOption?.length < 1) {
      const option = await apiCallPost(URLS.GET_MODIFIED_IDS, {}, true, false);
      setVerticalOption(option?.data?.data?.vertical);
    }
  };

  // Effect to fetch vertical options
  useEffect(() => {
    callMetaAPI();
  }, []);

  // Function to close popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    props.setChildToParentValue(false);
    setAddUserData(initialAddUser);
    setUserSearch(false);
  };

  // Function to handle input changes
  const changeHandler = (e, name, valType) => {
    let err = true;
    let temp = { ...addUserData };
    if (name !== "selectVertical") {
      temp[name] = e.target.value;
    } else {
      temp[name] = {
        label: e?.label,
        value: e?.value,
      };
    }
    err = checkError(valType, e?.target?.value || e?.value, temp);
    setAddUserData({ ...temp });
    setLocalError(err);
  };

  // Function to submit form data
  const submitHandler = async () => {
    const payload = {
      organisation_interest_id: rowList?.organisation_interest_id,
      user_id: 1, // not available
      vertical_type: addUserData?.selectVertical.value,
      first_name: addUserData?.fname,
      last_name: addUserData?.lname,
      mobile: addUserData?.mobile,
      email: addUserData?.email,
    };
    if (!localError) {
      const res = await apiCallPost(URLS.ADD_USER, payload);
      if (res?.status === 200) {
        handleClosePopup();
        getInnerTableData();
        setUserSearch(false);
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message);
        getUsers();
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[99] flex">
      <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[90%] md:max-w-[663px] m-auto flex items-center max-h-[92%] min-w-[300px] md:min-w-[663px]">
        <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg whitespace-normal">
          <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
            <div className="font-bold text-xl text-color[#252C32]">
              Add User
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p mb-24p">
            <ul className="border border-orangeColor bg-orangeColor/20 flex p-15p justify-between rounded flex-wrap">
              <li className="text-sm font-bold color-[#484D68] basis-2/4 mb-1 relative pl-3">
                <span className="text-colorGrey font-normal absolute left-0">
                  Role -
                </span>{" "}
                {rowList?.role_name || rowList?.role_title}
              </li>
              <li className="text-sm font-bold color-[#484D68] basis-2/4 mb-1 relative pl-5">
                <span className="text-colorGrey font-normal absolute left-0">
                  Domain -
                </span>{" "}
                {rowList?.category_name || rowList?.category_title}
              </li>
              <li className="text-sm font-bold color-[#484D68] basis-2/4 relative pl-8">
                <span className="text-colorGrey font-normal absolute left-0">
                  Transaction Type -
                </span>{" "}
                {rowList?.transaction_type_name ||
                  rowList?.transaction_type_title}
              </li>
              <li className="text-sm font-bold color-[#484D68] basis-2/4 relative pl-2">
                <span className="text-colorGrey font-normal absolute left-0">
                  API -
                </span>
                {rowList?.api_version_name || rowList?.api_version_title}
              </li>
            </ul>
          </div>
          <div className="px-24p overflow-y-auto relative max-h-[calc(100vh-300px)] grid grid-cols-2 gap-x-1 pt-[12px]">
            <TextInput
              className=""
              label="First Name "
              name="fname"
              type="text"
              validationType="name"
              value={addUserData?.fname}
              onChange={(e) => changeHandler(e, "fname", "name")}
              errorMessage="Please enter valid First Name"
              required={true}
            />
            <TextInput
              className=""
              label="Last Name "
              name="lname"
              type="text"
              validationType="name"
              value={addUserData?.lname}
              onChange={(e) => changeHandler(e, "lname", "name")}
              errorMessage="Please enter valid Last Name"
              required={true}
            />
            <TextInput
              className=""
              label="Mobile Number"
              name="mobile"
              type="text"
              validationType="mobile"
              value={addUserData?.mobile}
              onChange={(e) => {
                if (
                  e.target.value.length <= 10 &&
                  (/^\d+$/.test(e.target.value) || !e.target.value)
                ) {
                  changeHandler(e, "mobile", "mobile");
                }
              }}
              errorMessage="Please enter valid Mobile Number"
              required={true}
            />
            <TextInput
              className=""
              label="Email "
              name="email"
              type="email"
              validationType="email"
              value={addUserData?.email}
              onChange={(e) => changeHandler(e, "email", "email")}
              errorMessage="Please enter valid Email"
              required={true}
            />
            <DropdownInput
              title="Select Vertical"
              name="selectVertical"
              placeholder="Select Vertical"
              value={addUserData.selectVertical}
              options={verticalOption}
              className="mb-1"
              onChange={(e) => changeHandler(e, "selectVertical", "dropDown")}
              required={true}
            />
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
              name="Add User"
              className={`${localError || isAddUser ? "disable" : ""}`}
              onClickFunc={submitHandler}
            />
          </div>
        </div>
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </div>
  );
};

export default AddUser;
