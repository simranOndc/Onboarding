import { useEffect, useState } from "react";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import NestedDropdownInput from "../../../../../common/FormsFields/NestedDropdownInput";
import RadioboxInput from "../../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../../common/submitBtn";
import { apiCallPost } from "../../../../../utils/api";
import { emailPattern, fqdnPattern } from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";

// Initial data structure for form inputs
const initialData = {
  environment: "",
  name: "",
  email: "",
  role: {},
  category: {},
  transaction: {},
  api: {},
  domain: [],
  subscriber_id: "",
  subscriber_url: "",
  tsp_organisation_name: "",
  env_request_type: "1",
};

const EnvAccessModal = ({
  selectedItem,
  selectedTabId,
  passDataToComply,
  interestLevelData,
  closePopup,
}) => {
  // State variables to manage form data and metadata
  const [inputsData, setInputsData] = useState({
    ...initialData,
    domain: [],
    role: {
      label: interestLevelData?.role_title,
      value: interestLevelData?.role_id,
    },
    category: {
      label: interestLevelData?.category_title,
      value: interestLevelData?.category_id,
    },
    transaction: {
      label: interestLevelData?.transaction_type_title,
      value: interestLevelData?.transaction_type_id,
    },
    api: {
      label: interestLevelData?.api_version_title,
      value: interestLevelData?.api_version_id,
    },
  });
  const [metaData, setMetaData] = useState({});
  // Add/remove overflow-hidden class to body to prevent background scrolling
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Fetch metadata based on selectedTabId and interestLevelData
  useEffect(() => {
    getData();
  }, []);

  // Function to fetch metadata
  const getData = async () => {
    let payload;
    payload = {
      role_id: interestLevelData?.role_id,
      category_id: interestLevelData?.category_id,
      transaction_type_id: interestLevelData?.transaction_type_id,
      api_version_id: interestLevelData?.api_version_id,
      stage_id: selectedTabId,
    };
    const response = await apiCallPost(
      URLS.ENVIRONMENT_ACCESS_META,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      setMetaData({
        roleOptions: data?.roles?.map((d) => {
          return {
            label: d.role_name,
            value: d.role_id,
          };
        }),
        transactionOptions: data?.transaction_types?.map((d) => {
          return {
            label: d.name,
            value: d.transaction_type_id,
          };
        }),
        categoryOptions: data?.categories?.map((d) => {
          return {
            label: d.name,
            value: d.category_id,
          };
        }),
        versionOptions: data?.api_versions?.map((d) => {
          return {
            label: d.version,
            value: d.api_version_id,
          };
        }),
        staging: data?.stages,
        domainOptions: data?.domain_types,
      });
      setInputsData({
        ...inputsData,
        name: data?.organisation_name,
        email: data?.email,
      });
      if (selectedTabId === 2) {
        setInputsData((prevInputsData) => ({
          ...prevInputsData,
          role: {
            label: interestLevelData?.role_name,
            value: interestLevelData?.role_id,
          },
          category: {
            label: interestLevelData?.category_name,
            value: interestLevelData?.category_id,
          },
          transaction: {
            label: interestLevelData?.transaction_type_name,
            value: interestLevelData?.transaction_type_id,
          },
          api: {
            label: interestLevelData?.api_version,
            value: interestLevelData?.api_version_id,
          },
        }));
      }
    }
  };

  // Toggle the access request popup visibility
  const handleAccessRequest = () => {
    closePopup();
  };

  // Handle form input changes
  const handleInputs = (e) => {
    setInputsData({ ...inputsData, [e.target.name]: e.target.value });
  };

  // Check for errors in the form inputs
  const errorPresentCheck = () => {
    let error = false;
    if (
      !inputsData?.name ||
      !inputsData?.email ||
      !emailPattern.test(inputsData?.email) ||
      !fqdnPattern.test(inputsData?.subscriber_id) ||
      !inputsData?.role?.value ||
      !inputsData?.domain?.length ||
      !inputsData?.subscriber_id?.trim() ||
      !inputsData?.subscriber_url?.trim()
    ) {
      error = true;
    }
    if (selectedTabId === 2) {
      if (
        !inputsData?.category?.value ||
        !inputsData?.transaction?.value ||
        !inputsData?.api?.value
      ) {
        error = true;
      }
    }
    return error;
  };

  const handleDropdown = (selectedOption, name) => {
    const _updatedData = {
      ...inputsData,
      [name]: selectedOption,
    };

    setInputsData(_updatedData);
  };

  // Submit the form
  const submitForm = async () => {
    if (!errorPresentCheck()) {
      const payload = {
        stage_id: selectedTabId,
        organisation_name: inputsData?.name,
        organisation_spoc_email: inputsData?.email,
        role_id: inputsData?.role?.value,
        category_id: inputsData?.category?.value,
        api_version_id: inputsData?.api?.value,
        transaction_type_id: inputsData?.transaction?.value,
        domain_id: inputsData?.domain,
        subscriber_id: inputsData?.subscriber_id,
        subscriber_url: inputsData?.subscriber_url,
        tsp_organisation_name: inputsData?.tsp_organisation_name,
        env_request_type: inputsData?.env_request_type,
      };
      passDataToComply(payload);
    }
  };

  const envRequired =
    inputsData?.environment === "pre-prod" ||
    inputsData?.environment === "beta-prod";
  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60"
      onClick={handleAccessRequest}
    >
      <div
        className="max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full xl:max-w-[1120px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-10p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Whitelisting of Subscriber ID
              <p className="font-normal text-sm text-colorGrey">
                This form helps NPs to get their Subscriber ID whitelisted in
                different environment
              </p>
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={handleAccessRequest}
            >
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-14p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="mb-[32px] border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap justify-between">
              <div className="relative py-12p mx-12p ">
                <div className="text-sm flex cursor-pointer">
                  <span className="text-[#838383] font-normal mr-10p shrink-0">
                    Role:
                  </span>
                  <span className="block font-bold text-[#484D68]">
                    {interestLevelData?.role_title}
                  </span>
                </div>
              </div>
              <div className="relative py-12p mx-12p ">
                <div className="text-sm flex cursor-pointer">
                  <span className="text-[#838383] font-normal mr-10p shrink-0">
                    Domain:
                  </span>
                  <span className="block font-bold text-[#484D68]">
                    {interestLevelData?.category_title}
                  </span>
                </div>
              </div>
              <div className="relative py-12p mx-12p ">
                <div className="text-sm flex cursor-pointer">
                  <span className="text-[#838383] font-normal mr-10p shrink-0">
                    Transaction Type:
                  </span>
                  <span className="block font-bold text-[#484D68]">
                    {interestLevelData?.transaction_type_title}
                  </span>
                </div>
              </div>
              <div className="relative py-12p mx-12p ">
                <div className="text-sm flex cursor-pointer">
                  <span className="text-[#838383] font-normal mr-10p shrink-0">
                    API:
                  </span>
                  <span className="block font-bold text-[#484D68]">
                    {interestLevelData?.api_version_title}
                  </span>
                </div>
              </div>
            </div>
            {selectedTabId === 2 && (
              <div className="text-sm font-bold text-colorGrey mb-12p">
                Please Select the Enviroment
              </div>
            )}

            {selectedTabId === 2 && (
              <div className="flex gap-x-8p mb-2">
                {selectedItem?.responses?.[0].response_type === 9 && (
                  <div
                    className={`border rounded-lg py-10p px-12p bg-bgDarkBlue/10 border-colorDarkBlue`}
                  >
                    <RadioboxInput
                      name="environment"
                      value="pre-prod"
                      label="Pre-Prod"
                      id="pre-prod"
                      checked={true}
                      // onChange={(e) => handleInputs(e)}
                    />
                  </div>
                )}
                {selectedItem?.responses?.[0].response_type === 10 && (
                  <div
                    className={`border rounded-lg py-10p px-12p bg-bgDarkBlue/10 border-colorDarkBlue`}
                  >
                    <RadioboxInput
                      name="environment"
                      value="beta-prod"
                      label="Beta-Prod"
                      id="beta-prod"
                      checked={true}
                      // onChange={(e) => handleInputs(e)}
                    />
                  </div>
                )}
              </div>
            )}
            <div>
              <div className="text-sm font-bold text-colorGrey mb-12p">
                Please select Request Type
                <sup className="text-errorColor font-normal">*</sup>
              </div>
              <div className="mb-2">
                <div className={`flex gap-x-8p `}>
                  <div
                    className={`border rounded-lg py-10p px-12p ${
                      inputsData?.env_request_type === "1"
                        ? ` bg-bgDarkBlue/10 border-colorDarkBlue`
                        : "border-colorGrey/20"
                    }`}
                  >
                    <RadioboxInput
                      name="env_request_type"
                      value="1"
                      label="New Request"
                      id="1"
                      checked={inputsData?.env_request_type === "1"}
                      onChange={(e) => handleInputs(e)}
                    />
                  </div>
                </div>
              </div>
            </div>
            {selectedTabId !== 2 && (
              <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                <DropdownInput
                  title="Role"
                  name="role"
                  placeholder="Role"
                  value={inputsData?.role}
                  options={metaData?.roleOptions}
                  className=""
                  isDisabled={true}
                  required={true}
                  validateSelf={true}
                />

                <DropdownInput
                  title="Domain"
                  name="category"
                  placeholder="Domain"
                  value={inputsData?.category}
                  options={metaData?.categoryOptions}
                  className=""
                  isDisabled={true}
                  required={envRequired}
                  validateSelf={envRequired}
                />
                <DropdownInput
                  title="Transaction Type"
                  name="transactionType"
                  placeholder="Transaction Type"
                  value={inputsData?.transaction}
                  options={metaData?.transactionOptions}
                  className=""
                  isDisabled={true}
                  required={envRequired}
                  validateSelf={envRequired}
                />
                <DropdownInput
                  title="API"
                  name="api"
                  placeholder="API"
                  value={inputsData?.api}
                  options={metaData?.versionOptions}
                  className=""
                  isDisabled={true}
                  required={envRequired}
                  validateSelf={envRequired}
                />
              </div>
            )}
            <div>
              <NestedDropdownInput
                required={true}
                value={inputsData?.domain || []}
                onChange={(e) => handleDropdown(e, "domain")}
                options={metaData?.domainOptions || []}
                disable={false}
                placeholder={" "}
                label="Domain of Products or Services"
                errorMessage={""}
              />
            </div>
            <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-3">
              <TextInput
                className=""
                label="Share TSP Name (If any)"
                name="tsp_organisation_name"
                validationType=""
                value={inputsData?.tsp_organisation_name}
                onChange={(e) => {
                  handleInputs(e);
                }}
                errorMessage="Please enter valid data"
                required={false}
              />
              <div>
                <TextInput
                  className=""
                  label="Subscriber Id to be whitelisted"
                  name="subscriber_id"
                  validationType="fqdn"
                  value={inputsData?.subscriber_id}
                  onKeyDown={(evt) => [","] == evt.key && evt.preventDefault()}
                  onChange={(e) => {
                    handleInputs(e);
                  }}
                  errorMessage="Please enter valid subscriber id"
                  required={true}
                />
              </div>
              <div>
                <TextInput
                  className=""
                  label="Subscriber URL to be whitelisted"
                  name="subscriber_url"
                  validationType="name"
                  value={inputsData?.subscriber_url}
                  onChange={(e) => {
                    handleInputs(e);
                  }}
                  errorMessage="Please enter valid URL"
                  required={true}
                />
              </div>
            </div>
            <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              <SubmitBtn
                name="Submit"
                className={`${errorPresentCheck() && "disable"}`}
                onClickFunc={() => submitForm()}
              />
            </div>
          </div>
          <div className="px-24p pt-20p"></div>
        </div>
      </div>
    </div>
  );
};

export default EnvAccessModal;
