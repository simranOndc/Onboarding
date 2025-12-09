import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import CloseIcon from "../../../../common/icons/CloseIcon";

import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";

const startingState = {
  role_id: {},
  domain: {},
  transaction_type_id: {},
  api_version_id: {},
  status: { label: "Active", value: "1" },
};
const initialReqData = {
  requirments: [
    {
      obligations: [],
      selectedOption: {},
      selectOption: [],
      stage_name: "Staging",
      stage: 1,
    },
    {
      obligations: [],
      selectedOption: {},
      selectOption: [],
      stage_name: "Pre-Prod",
      stage: 2,
    },
    {
      obligations: [],
      selectedOption: {},
      selectOption: [],
      stage_name: "Beta-Prod",
      stage: 3,
    },
  ],
};
const CreateMapping = ({
  editMode,
  handleClosePopup,
  successHandler,
  selectedData,
}) => {
  const [roleData, setRoleData] = useState([]);
  const [createPlanData, setCreatePlanData] = useState(startingState);
  const [domainData, setDomainData] = useState([]);
  const [transactionData, setTransactionData] = useState([]);
  const [apiVersionData, setApiVersionData] = useState([]);
  const [requirementData, setRequirementData] = useState(initialReqData);
  const [valueReset, setValueReset] = useState(0);
  const [statusData] = useState(
    editMode
      ? [
          { label: "Active", value: "1" },
          { label: "Inactive", value: "0" },
        ]
      : [{ label: "Active", value: "1" }]
  );

  useEffect(() => {
    getDropDownData(
      createPlanData.role_id.value,
      createPlanData.domain.value,
      createPlanData.transaction_type_id.value,
      createPlanData.api_version_id.value
    );
    if (
      createPlanData.role_id.value !== undefined &&
      createPlanData.domain.value !== undefined &&
      createPlanData.transaction_type_id.value !== undefined &&
      createPlanData.api_version_id.label !== undefined
    ) {
      checkRegistryReq();
    }
  }, [
    createPlanData?.role_id?.value,
    createPlanData?.domain?.value,
    createPlanData?.transaction_type_id?.value,
    createPlanData?.api_version_id?.value,
  ]);

  useEffect(() => {
    if (editMode) {
      setCreatePlanData({
        ...createPlanData,
        role_id: { label: selectedData?.role, value: selectedData?.role_id },
        domain: {
          label: selectedData?.category,
          value: selectedData?.category_id,
        },
        transaction_type_id: {
          label: selectedData?.transaction_type,
          value: selectedData?.transaction_type_id,
        },
        api_version_id: {
          label: selectedData?.api_version,
          value: selectedData?.api_version_id,
        },
        status: +selectedData?.status
          ? { label: "Active", value: "1" }
          : { label: "Inactive", value: "0" },
      });
    }
  }, [selectedData]);

  const getDropDownData = async (
    role_id,
    domain,
    transaction_type_id,
    api_version_id
  ) => {
    const payload = {
      role_id: role_id ? role_id : null,
      domain: domain ? domain : null,
      transactionType: transaction_type_id ? transaction_type_id : null,
      apiVersion: api_version_id ? api_version_id : null,
    };
    setValueReset(valueReset + 1);
    setRequirementData(initialReqData);
    const res = await apiCallPost(URLS.ADMIN_REISTRY_META, payload, true, true);
    if (res.status === 200) {
      let dataSet = res?.data?.data;
      setRoleData(dataSet?.roleMeta);
      if (role_id) {
        setDomainData(dataSet?.domainMeta);
      }
      if (domain) {
        setTransactionData(dataSet?.transactionMeta);
      }
      if (transaction_type_id) {
        setApiVersionData(dataSet?.apiVersionMeta);
      }
    }
  };

  const checkRegistryReq = async () => {
    const payload = {
      role: createPlanData.role_id.value,
      domain: createPlanData.domain.value,
      transaction_type: createPlanData.transaction_type_id.value,
      api_version: createPlanData.api_version_id.value,
    };
    const res = await apiCallPost(
      URLS.ADMIN_REISTRY_REQIREMENTS,
      payload,
      true
    );
    if (res?.data?.data) {
      const dataSet = { ...res?.data?.data };
      if (dataSet?.requirments) {
        dataSet?.requirments?.map((data) => {
          const options = [];
          data?.obligations?.map((item) => {
            const obj = {
              label: item?.obligation_id,
              value: item?.obligation_id,
              title: item?.title,
            };
            options.push(obj);
          });
          data.selectOption = options;
          let selectedOption = {};
          if (editMode && valueReset == 1) {
            selectedData?.obligations.map((item) => {
              if (item?.stage == data?.stage) {
                options?.forEach((itemInner) => {
                  if (itemInner?.value == item.obligation_id) {
                    selectedOption.label = itemInner.label;
                    selectedOption.value = itemInner.value;
                    selectedOption.title = itemInner.title;
                  }
                });
              }
            });
          }
          data.selectedOption = selectedOption;
        });
        setRequirementData(
          dataSet?.requirments?.length ? dataSet : initialReqData
        );
      } else {
        setRequirementData(initialReqData);
      }
    }
  };

  const changeHandler = (value, index, titleMode) => {
    const dataSet = { ...requirementData };
    if (titleMode) {
      dataSet.requirments[index].selectedOption.title = value;
    } else {
      dataSet.requirments[index].selectedOption = value;
    }
    setRequirementData(dataSet);
  };

  const checkInnerValues = () => {
    let isValid;
    const dataSet = { ...requirementData };
    const data = dataSet.requirments?.map((data) => {
      if (
        data?.selectedOption?.value !== undefined &&
        data?.selectedOption?.title !== ""
      ) {
        isValid = true;
      } else {
        isValid = false;
      }
      return isValid;
    });
    const finalCheck = data?.includes(false);
    return !finalCheck;
  };

  const checkDisable = () => {
    let isValid;
    if (
      createPlanData.role_id.value !== undefined &&
      createPlanData.domain.value !== undefined &&
      createPlanData.transaction_type_id.value !== undefined &&
      createPlanData.api_version_id.label !== undefined &&
      checkInnerValues()
    ) {
      isValid = false;
    } else {
      isValid = true;
    }
    return isValid;
  };

  const submitHandler = async () => {
    const obligationsData = [];
    requirementData?.requirments?.forEach((data) => {
      obligationsData.push({
        stage: data?.stage,
        obligation_id: data?.selectedOption?.value,
      });
    });
    const payload = {
      configuration_id: requirementData?.configuration_id,
      obligations: obligationsData,
      status: Number(createPlanData?.status?.value),
    };
    const res = await apiCallPost(
      editMode ? URLS.ADMIN_REISTRY_EDIT : URLS.ADMIN_REISTRY_CREATE,
      payload,
      true,
      true
    );
    if (res?.data?.data) {
      successHandler(res?.data?.data?.message);
      handleClosePopup();
    }
  };

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <div className="bg-[#000000] bg-opacity-60 fixed top-0 left-0 w-full h-full outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[960px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p  mb-12p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editMode ? "Edit Registry Mapping" : "Create Registry Mapping"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-12p pb-4p relative overflow-y-auto flex-auto">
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
                title="Domain"
                name="status_type"
                placeholder="Domain"
                value={createPlanData.domain}
                options={domainData}
                required={true}
                className=""
                onChange={(selectedOption) =>
                  setCreatePlanData({
                    ...startingState,
                    role_id: createPlanData.role_id,
                    domain: selectedOption,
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
                    domain: createPlanData.domain,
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
              <DropdownInput
                title="Registry Mapping Status"
                name="status_type"
                placeholder="Registry Mapping Status"
                value={createPlanData.status}
                options={statusData}
                required={true}
                className=""
                onChange={(selectedOption) => {
                  setCreatePlanData({
                    ...createPlanData,
                    status: selectedOption,
                  });
                }}
                validationType="dropDown"
                validateSelf={true}
              />
            </div>
            <div className="mt-[12px] mb-1 font-bold">Map to</div>
            {requirementData?.requirments?.map((data, key) => (
              <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p " key={key}>
                <DropdownInput
                  title={`${data?.stage_name} Requirement ID`}
                  name="requirementID"
                  placeholder={`${data?.stage_name} Requirement ID`}
                  value={data.selectedOption}
                  options={data?.selectOption}
                  required={true}
                  className=""
                  onChange={(selectedOption) => {
                    changeHandler(selectedOption, key);
                  }}
                  validationType="dropDown"
                  validateSelf={true}
                />
                <TextInput
                  className=""
                  type="text"
                  label={`${data?.stage_name} Requirement Tittle`}
                  name="requirementTittle"
                  maxLength={500}
                  value={
                    data.selectedOption.title ? data.selectedOption.title : ""
                  }
                  onChange={(e) => changeHandler(e.target.value, key, "title")}
                  errorMessage=""
                  disable={true}
                />
              </div>
            ))}
          </div>

          <div className="p-24p pt-0 grid grid-cols-2 gap-24p mt-[14px]">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              name={editMode ? "Update" : "Submit"}
              className={checkDisable() && "disable"}
              onClickFunc={submitHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateMapping;
