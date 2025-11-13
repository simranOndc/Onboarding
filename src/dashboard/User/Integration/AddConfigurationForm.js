import React, { useContext, useEffect, useState } from "react";
import BouncyLoader from "../../../common/BouncyLoader";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

let initialState = {
  role_id: "",
  category_id: "",
  transaction_type_id: "",
  api_version_id: "",
};

const AddConfigurationForm = ({
  setIsSuccess,
  setShowMsg,
  showAddConfig,
  setShowAddConfig = () => {},
  getListData = () => {},
}) => {
  const [error, setError] = useState(false);
  const [roleData, setRoleData] = useState();
  const [categoryData, setCategoryData] = useState();
  const [transactionData, setTransactionData] = useState();
  const [apiVersionData, setApiVersionData] = useState();
  const [createDetails, setCreateDetails] = useState(initialState);
  const [isLoader, setIsLoader] = useState(false);

  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-interest"]?.[
      "submit-interest"
    ];
  const isAdd = +accessPermissions === 1 ? false : true;

  const closeModal = () => {
    setShowAddConfig(false);
  };

  // useEffect hook to fetch dropdown data and reset form
  useEffect(() => {
    getDropDownData();
  }, [createDetails]);

  useEffect(() => {
    // Add class to body to prevent scrolling
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  const handleChange = (selectedOption, field) => {
    let temp = { ...createDetails, [field]: selectedOption };
    if (field === "role_id") {
      temp.category_id = "";
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "category_id") {
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "transaction_type_id") {
      temp.api_version_id = "";
    }
    setCreateDetails(temp);
  };

  // Function to fetch dropdown data from API
  const getDropDownData = async () => {
    setIsLoader(true);
    // const details = isEditRoleShow ? editData : createDetails;
    const payload = {
      role_id: createDetails.role_id.value || null,
      category_id: createDetails.category_id.value || null,
      transaction_type_id: createDetails.transaction_type_id.value || null,
      api_version_id: createDetails.api_version_id.value || null,
    };

    // Loader state while fetching data
    !createDetails.api_version_id.value &&
    (createDetails.role_id.value ||
      createDetails.category_id.value ||
      createDetails.transaction_type_id.value)
      ? setIsLoader(true)
      : "";

    // API call to fetch dropdown data
    const data = await apiCallPost(
      URLS.POST_DROPDOWN_SUBMIT_INTEREST,
      payload,
      true,
      false
    );
    // Handling API response
    if (data.data.status === "success") {
      const roleValue = await getRoleValue(data?.data?.data["roles"]);
      setRoleData(roleValue);
      const categoryValue = await getCategoryValue(
        data?.data?.data["categories"]
      );
      setCategoryData(
        createDetails.role_id === "" ? [] : categoryValue
        // categoryValue
      );
      const transactionValue = await getTransactionValue(
        data?.data?.data["transaction_types"]
      );
      setTransactionData(createDetails.role_id === "" ? [] : transactionValue);

      const apiVersionValue = await getApiVersionValue(
        data?.data?.data["api_versions"]
      );

      // Auto fill logic if dropdown have single value in TT
      let temp = { ...createDetails };
      if (
        createDetails?.category_id &&
        transactionValue?.length === 1 &&
        createDetails?.transaction_type_id === ""
      ) {
        temp = {
          ...createDetails,
          ["transaction_type_id"]: transactionValue?.[0],
        };
        setCreateDetails(temp);
      }

      setApiVersionData(createDetails.role_id === "" ? [] : apiVersionValue);

      // Auto fill logic if dropdown have single value in API version
      setTimeout(() => {
        if (
          createDetails?.transaction_type_id?.value &&
          apiVersionValue?.length === 1 &&
          isEmpty(createDetails?.api_version_id)
        ) {
          temp = {
            ...createDetails,
            ["api_version_id"]: apiVersionValue?.[0],
          };
          setCreateDetails(temp);
        } else {
          temp = {
            ...createDetails,
            ["api_version_id"]: "",
          };
        }
      }, 1);

      setIsLoader(false);
    } else {
      setIsLoader(false);
    }
  };

  // Function to format role data for dropdown
  const getRoleValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return {
          label: data.role_name,
          value: data.role_id,
        };
      });
      return options;
    }
  };

  // Function to format category data for dropdown
  const getCategoryValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return { label: data.name, value: data.category_id };
      });
      return options;
    }
  };

  // Function to format transaction type data for dropdown
  const getTransactionValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return { label: data.name, value: data.transaction_type_id };
      });
      return options;
    }
  };

  // Function to format API version data for dropdown
  const getApiVersionValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return {
          label: data.version,
          value: data.api_version_id,
        };
      });
      return options;
    }
  };

  // Function to check for form errors
  const checkError = () => {
    let isValid;
    if (
      !createDetails ||
      !createDetails.api_version_id ||
      !createDetails.category_id ||
      !createDetails.role_id ||
      !createDetails.transaction_type_id
    ) {
      isValid = true;
    } else {
      isValid = false;
    }
    return isValid;
  };

  // Function to handle form submission
  const onSubmit = async () => {
    if (!checkError()) {
      const payload = {
        role_id: createDetails.role_id.value,
        category_id: createDetails.category_id.value,
        transaction_type_id: createDetails.transaction_type_id.value,
        api_version_id: createDetails.api_version_id.value,
      };

      const data = await apiCallPost(URLS.POST_SUBMIT_INTEREST, payload, true);
      if (data?.status === 200 && data?.data?.data) {
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
        setCreateDetails(initialState);
        setShowAddConfig(false);
        getListData();
      } else {
        // setCreateDetails(initialState);
        getDropDownData();
      }
    } else {
      setError(true);
    }
  };

  if (!showAddConfig) {
    return false;
  }
  return (
    <>
      <div className="fixed top-[0] left-[0] m-auto right-[0] bottom-[0] z-[9999] max-w-[100%] w-[978px] h-[500px] md:h-[330px] rounded-[20px] block p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
        <div className="flex justify-between">
          <div className="font-bold text-[24px] text-colorLightBlack mb-[12px]">
            Add configuration
          </div>
          <div className="cursor-pointer" onClick={() => closeModal()}>
            <CloseIcon />
          </div>
        </div>
        <i className="h-[1px] w-[100%] bg-[#61606033] block mb-[40px]" />
        {isLoader && (
          <BouncyLoader
            fullpage={false}
            className="absolute top-[0] left-[0] max-w-[100%] w-[978px] h-[330px] rounded-[20px] !bg-[#fff] z-[9999] flex justify-center items-center opacity-50"
          />
        )}
        <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          <DropdownInput
            name="role"
            placeholder="Role"
            value={createDetails.role_id}
            required
            options={roleData}
            className={`employeeDropdown ${
              (roleData || []).length < 1 ? "disable" : ""
            }`}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "role_id")
            }
            validationType="dropDown"
            error={error}
            errorMessage="Please select a value for Role."
          />

          <DropdownInput
            name="category"
            placeholder="Domain"
            required
            value={createDetails.category_id}
            options={categoryData}
            className={`employeeDropdown  ${
              (categoryData || []).length < 1 ? "disable" : ""
            }`}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "category_id")
            }
            validationType="dropDown"
            error={error}
            errorMessage="Please select a value for Domain."
          />

          <DropdownInput
            name="transaction_type"
            placeholder="Transaction type"
            required
            value={createDetails.transaction_type_id}
            options={transactionData}
            className={`employeeDropdown ${
              (transactionData || []).length < 1 ? "disable" : ""
            }`}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "transaction_type_id")
            }
            validationType="dropDown"
            error={error}
            errorMessage="Please select a value for Transaction Type."
          />
          <DropdownInput
            name="api_version"
            placeholder="API Version"
            required
            value={createDetails.api_version_id}
            options={apiVersionData}
            className={`employeeDropdown ${
              (apiVersionData || []).length < 1 ? "disable" : ""
            }`}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "api_version_id")
            }
            validationType="dropDown"
            error={error}
            errorMessage="Please select a value for API Version."
          />
        </div>
        <div className="flex grid gap-x-24p md:grid-cols-2 sm:grid-cols-1 mb-[4px]">
          <div className="max-sm:order-2 max-sm:mt-[16px]">
            <SubmitBtn
              type="button"
              className="button-outline mb-[16px] md:mb-0"
              name="Close"
              onClickFunc={() => closeModal()}
            />
          </div>
          <SubmitBtn
            type="button"
            className={
              (!createDetails ||
                !createDetails.api_version_id ||
                !createDetails.transaction_type_id ||
                !createDetails.category_id ||
                !createDetails.role_id ||
                isAdd) &&
              "disable"
            }
            name="Add"
            onClickFunc={() => onSubmit()}
          />
        </div>
      </div>
      <span className="fixed z-[99] bg-[#000] top-[0] left-[0] w-full h-full bg-[rgba(0,0,0,0.5)]" />
    </>
  );
};

export default AddConfigurationForm;
