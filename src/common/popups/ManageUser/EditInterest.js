import { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import DropdownInput from "../../FormsFields/DropdownInput";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";

const EditInterest = ({
  setEditInterestPopUp,
  selectedUser,
  getExpandedList,
  expandedSelectedID,
  setShowMsg,
  setIsSuccess,
}) => {
  // State variables for managing form data and error handling
  let initialState = {
    role_id: "",
    category_id: "",
    transaction_type_id: "",
    api_version_id: "",
    vertical_type: "",
  };
  // initial details for interest fields
  const [createDetails, setCreateDetails] = useState(initialState);
  const [roleData, setRoleData] = useState();
  const [categoryData, setCategoryData] = useState();
  const [transactionData, setTransactionData] = useState();
  const [apiVersionData, setApiVersionData] = useState();
  const [verticalData, setVerticalData] = useState([]);
  const [error, setError] = useState(false);

  // Effect to fetch dropdown values
  useEffect(() => {
    getDropDownRole();
  }, [createDetails]);

  // Effect to fetch dropdown values
  useEffect(() => {
    getDropDownVertical();
  }, []);

  const getDropDownRole = async () => {
    let payload = {
      // Payload for fetching dropdown values
      api_version_id: null,
      category_id: null,
      role_id: null,
      transaction_type_id: null,
    };
    if (!isEmpty(roleData)) {
      payload.role_id = createDetails?.role_id?.value; // Payload for fetching dropdown values
    }
    if (!isEmpty(categoryData)) {
      payload.category_id = createDetails.category_id.value;
    }
    if (!isEmpty(transactionData)) {
      payload.transaction_type_id = createDetails.transaction_type_id.value;
    }

    const data = await apiCallPost(URLS.GET_ROLE_DROP, payload, true, false); // API call to fetch dropdown values
    if (data.data.status === "success") {
      setRoleData(data?.data?.data?.roles || []);
      setCategoryData(data?.data?.data?.categories || []);
      setTransactionData(data?.data?.data?.transaction_types || []);
      setApiVersionData(data?.data?.data?.api_versions || []);
    }
  };

  // get vertical dropdown values
  const getDropDownVertical = async () => {
    const data = await apiCallPost(URLS.GET_MODIFIED_IDS, {}, true, false);
    if (data.data.status === "success") {
      setVerticalData(data.data.data.vertical || []);
    }
  };

  // Function to close popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setEditInterestPopUp(false);
  };

  // Function to handle dropdown changes
  const handleChange = (selectedOption, field) => {
    setCreateDetails({ ...createDetails, [field]: selectedOption });
  };

  // Function to check for errors in form fields
  const checkError = () => {
    let isError;
    if (
      !createDetails.api_version_id ||
      !createDetails.category_id ||
      !createDetails.role_id ||
      !createDetails.transaction_type_id ||
      !createDetails.vertical_type
    ) {
      isError = true;
    } else {
      isError = false;
    }
    return isError;
  };

  // Function to handle form submission
  const onSubmit = async () => {
    if (!checkError()) {
      const payload = {
        role_id: createDetails.role_id.value,
        category_id: createDetails.category_id.value,
        transaction_type_id: createDetails.transaction_type_id.value,
        api_version_id: createDetails.api_version_id.value,
        vertical_type: createDetails.vertical_type.value,
        user_id: selectedUser.user_id,
      };

      const data = await apiCallPost(
        URLS.MANAGE_USER_UPDATE_STATUS,
        payload,
        true
      );
      if (data?.status === 200 && data?.data?.data) {
        setCreateDetails(initialState);
        setError(false);
        handleClosePopup();
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
        getExpandedList(expandedSelectedID);
      } else {
        setCreateDetails(initialState);
        getDropDownRole();
        getDropDownVertical();
      }
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Map Interest
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Role"
                name="role"
                placeholder="Role"
                value={createDetails.role_id}
                options={roleData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "role_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Role."
                required={true}
              />

              <DropdownInput
                title="Domain"
                name="category"
                placeholder="Domain"
                value={createDetails.category_id}
                options={categoryData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "category_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Domain."
                required={true}
              />

              <DropdownInput
                title="Transaction Type"
                name="transaction_type"
                placeholder="Transaction type"
                value={createDetails.transaction_type_id}
                options={transactionData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "transaction_type_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Transaction Type."
                required={true}
              />
              <DropdownInput
                title="API Version"
                name="api_version"
                placeholder="API Version"
                value={createDetails.api_version_id}
                options={apiVersionData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "api_version_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for API Version."
                required={true}
              />
              <DropdownInput
                title="Vertical Type"
                name="vertical_type"
                placeholder="Vertical Type"
                value={createDetails.vertical_type}
                options={verticalData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "vertical_type")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Vertical Type."
                required={true}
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
              onClickFunc={onSubmit}
              className={`${checkError() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditInterest;
