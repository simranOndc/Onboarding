import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import BackIcon from "../../../../common/icons/BackIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { createOptions } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

// Define initial state for the component
const startingState = {
  role_id: {},
  category_id: {},
  transaction_type_id: {},
  api_version_id: {},
  configType: 0,
};

const SelectConfiguration = ({ setIsCreatePlanSetList, successHandler }) => {
  const [roleData, setRoleData] = useState([]);
  const [createPlanData, setCreatePlanData] = useState(startingState);
  const [categoryData, setCategoryData] = useState();
  const [transactionData, setTransactionData] = useState();
  const [apiVersionData, setApiVersionData] = useState();

  // Handle the back button click to navigate back to the plan set list view
  const handelBackViewPlanSetList = () => {
    setIsCreatePlanSetList(false);
  };

  // useEffect to fetch dropdown data based on selected values in createPlanData
  useEffect(() => {
    getDropDownData(
      createPlanData.role_id.value,
      createPlanData.category_id.value,
      createPlanData.transaction_type_id.value,
      createPlanData.api_version_id.value
    );
  }, [createPlanData]);

  // Initial data fetch on component mount
  useEffect(() => {
    getDropDownData();
  }, []);

  // Fetch dropdown data from API and set state
  const getDropDownData = async (
    role_id,
    category_id,
    transaction_type_id,
    api_version_id
  ) => {
    const payload = {
      role_id: role_id ? role_id : null,
      category_id: category_id ? category_id : null,
      transaction_type_id: transaction_type_id ? transaction_type_id : null,
      api_version_id: api_version_id ? api_version_id : null,
    };
    const res = await apiCallPost(
      URLS.ADMIN_CONFIGURATION_META,
      payload,
      true,
      true
    );
    if (res.status === 200) {
      let dataSet = res?.data?.data;
      setRoleData(createOptions(dataSet?.role, "role_name", "role_id"));
      if (role_id) {
        setCategoryData(
          createOptions(dataSet?.category, "name", "category_id")
        );
      }
      if (category_id) {
        setTransactionData(
          createOptions(dataSet?.transactiontype, "name", "transaction_type_id")
        );
      }
      if (transaction_type_id) {
        setApiVersionData(
          createOptions(dataSet?.apiVersion, "version", "api_version_id")
        );
      }
    }
  };

  // Check if the submit button should be disabled
  const checkDisable = () => {
    let err = true;
    if (
      createPlanData.role_id.value !== undefined &&
      createPlanData.category_id.value !== undefined &&
      createPlanData.transaction_type_id.value !== undefined &&
      createPlanData.api_version_id.label !== undefined
    ) {
      err = false;
    }
    return err;
  };

  // Submit handler for creating a new plan set
  const submitHandler = async () => {
    const payload = {
      role_id: createPlanData.role_id.value,
      category_id: createPlanData.category_id.value,
      transaction_type_id: createPlanData.transaction_type_id.value,
      api_version_id: createPlanData.api_version_id.value,
      module: createPlanData.configType,
    };
    const res = await apiCallPost(URLS.CREATE_PLANSET, payload, true, true);
    if (res?.status === 200) {
      const dataSet = res.data.data;
      successHandler({
        ...dataSet,
        api_version_id: createPlanData.api_version_id.value,
        category_id: createPlanData.category_id.value,
        category_name: createPlanData.category_id.label,
        role_id: createPlanData.role_id.value,
        role_name: createPlanData.role_id.label,
        transaction_name: createPlanData.transaction_type_id.label,
        transaction_type_id: createPlanData.transaction_type_id.value,
        version: createPlanData.api_version_id.label,
      });
    }
  };
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
        <div className="font-bold text-base lg:text-xl leading-30p text-colorLightBlack">
          Map Plan-Set to Configuration
        </div>
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center font-bold text-base text-colorLightBlack mb-1">
          <span
            className=" shrink-0 cursor-pointer mr-8p"
            onClick={handelBackViewPlanSetList}
          >
            <BackIcon />
          </span>
          Select Configuration
        </div>

        <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
          <DropdownInput
            title="Role Type"
            name="status_type"
            placeholder="Role Type"
            value={createPlanData.role_id}
            options={roleData}
            required={true}
            className=""
            onChange={(selectedOption) =>
              setCreatePlanData({
                ...startingState,
                role_id: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
          />
          <DropdownInput
            title="Category"
            name="status_type"
            placeholder="Category"
            value={createPlanData.category_id}
            options={categoryData}
            required={true}
            className=""
            onChange={(selectedOption) =>
              setCreatePlanData({
                ...startingState,
                role_id: createPlanData.role_id,
                category_id: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
          />
          <DropdownInput
            title="Transaction Type"
            name="status_type"
            placeholder="Transaction Type"
            value={createPlanData.transaction_type_id}
            options={transactionData}
            required={true}
            className=""
            onChange={(selectedOption) =>
              setCreatePlanData({
                ...startingState,
                role_id: createPlanData.role_id,
                category_id: createPlanData.category_id,
                transaction_type_id: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
          />
          <DropdownInput
            title="API Version"
            name="status_type"
            placeholder="API Version"
            value={createPlanData.api_version_id}
            options={apiVersionData}
            required={true}
            className=""
            onChange={(selectedOption) =>
              setCreatePlanData({
                ...createPlanData,
                api_version_id: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
          />
          <div className="flex gap-x-3 items-center h-[44px]">
            <RadioboxInput
              id="planSet"
              name="integrationPlanSet"
              label="Integration Plan-Set"
              className="mb-0"
              value={0}
              onChange={(e) =>
                setCreatePlanData({
                  ...createPlanData,
                  configType: e.target.value,
                })
              }
              checked={createPlanData.configType == 0 ? true : false}
            />
            <RadioboxInput
              id="compliancePlanSet"
              name="compliancePlanSet"
              label="Compliance Plan-Set"
              className="mb-0"
              value={1}
              onChange={(e) =>
                setCreatePlanData({
                  ...createPlanData,
                  configType: e.target.value,
                })
              }
              checked={createPlanData.configType == 1 ? true : false}
            />
            <RadioboxInput
              id="operationalPlanSet"
              name="operationalPlanSet"
              label="Operational Plan-Set"
              className="mb-0"
              value={2}
              onChange={(e) =>
                setCreatePlanData({
                  ...createPlanData,
                  configType: e.target.value,
                })
              }
              checked={createPlanData.configType == 2 ? true : false}
            />
          </div>
        </div>
        <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
          <SubmitBtn
            type="submit"
            name="Create Plan-Set"
            onClickFunc={() => submitHandler()}
            className={`${checkDisable() && "disable"}`}
          />
        </div>
      </div>
    </>
  );
};

export default SelectConfiguration;
