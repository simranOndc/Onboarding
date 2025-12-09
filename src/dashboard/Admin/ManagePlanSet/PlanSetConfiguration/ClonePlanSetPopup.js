/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { apiCallPost } from "../../../../utils/api";
import { createOptions } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

const startingState = {
  role_id: {},
  category_id: {},
  transaction_type_id: {},
  api_version_id: {},
};

const ClonePlanSetPopup = ({
  setChildToParentValue,
  selectedItem,
  cloneHandler = () => {},
}) => {
  const [roleData, setRoleData] = useState([]);
  const [createPlanData, setCreatePlanData] = useState(startingState);
  const [categoryData, setCategoryData] = useState();
  const [transactionData, setTransactionData] = useState();
  const [apiVersionData, setApiVersionData] = useState();

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  useEffect(() => {
    getDropDownData(
      createPlanData.role_id.value,
      createPlanData.category_id.value,
      createPlanData.transaction_type_id.value,
      createPlanData.api_version_id.value
    );
  }, [createPlanData]);

  useEffect(() => {
    getDropDownData();
  }, []);

  useEffect(() => {
    setCreatePlanData({
      role_id: {
        value: selectedItem?.role_id,
        label: selectedItem?.role_name,
      },
      category_id: {
        value: selectedItem?.category_id,
        label: selectedItem?.category_name,
      },
      transaction_type_id: {
        value: selectedItem?.transaction_type_id,
        label: selectedItem?.transaction_name,
      },
      api_version_id: {
        value: selectedItem?.api_version_id,
        label: selectedItem?.version,
      },
    });
  }, [selectedItem]);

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
      setCategoryData(createOptions(dataSet?.category, "name", "category_id"));
      setTransactionData(
        createOptions(dataSet?.transactiontype, "name", "transaction_type_id")
      );
      setApiVersionData(
        createOptions(dataSet?.apiVersion, "version", "api_version_id")
      );
    }
  };

  const checkDisable = () => {
    let isValid;
    if (
      createPlanData.role_id.value !== undefined &&
      createPlanData.category_id.value !== undefined &&
      createPlanData.transaction_type_id.value !== undefined &&
      createPlanData.api_version_id.label !== undefined
    ) {
      isValid = false;
    } else {
      isValid = true;
    }
    return isValid;
  };

  const submitHandler = async () => {
    const payload = {
      config_planset_id: selectedItem?.config_planset_id,
      role_id: createPlanData.role_id.value,
      category_id: createPlanData.category_id.value,
      transaction_type_id: createPlanData.transaction_type_id.value,
      api_version_id: createPlanData.api_version_id.value,
    };
    const res = await apiCallPost(URLS.CLONE_PLANSET, payload, true, true);
    if (res.status === 200) {
      cloneHandler(res?.data?.data?.message);
    }
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Clone Plan-Set
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Role Type"
                name="role_type"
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
                title="Domain"
                name="category"
                placeholder="Domain"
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
                name="transaction_type"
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
                name="API_version"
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
            </div>
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Clone"
              onClickFunc={submitHandler}
              className={checkDisable() && `${"disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClonePlanSetPopup;
