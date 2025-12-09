import { useEffect, useState } from "react";
import DropdownInput from "../FormsFields/DropdownInput";
import RadioboxInput from "../FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import { ToastMessages } from "../ToastMessages";
import CloseIcon from "../icons/CloseIcon";
// import InfoIcon from "../icons/InfoIcon";
import { apiCallPost } from "../../utils/api";
import { emailPattern, fqdnPattern } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import NestedDropdownInput from "../FormsFields/NestedDropdownInput";
import SubmitBtn from "../submitBtn";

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
};

const CreateEnvAccessRequestPopup = ({
  selectedTabId,
  getEnvAccessList,
  interestLevelData,
  setEnvirornmentAccessPopup,
}) => {
  // State variables to manage form data and metadata
  const [inputsData, setInputsData] = useState({ ...initialData, domain: [] });
  const [metaData, setMetaData] = useState({});
  const [interestData, setInterestData] = useState({});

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
  }, [
    selectedTabId == 2
      ? (selectedTabId, interestLevelData)
      : (inputsData?.role, inputsData?.category, inputsData?.transaction),
  ]);

  // Function to fetch metadata
  const getData = async () => {
    let payload;
    if (selectedTabId === 2) {
      payload = {
        role_id: interestLevelData?.role_id,
        category_id: interestLevelData?.category_id,
        transaction_type_id: interestLevelData?.transaction_type_id,
        api_version_id: interestLevelData?.api_version_id,
        stage_id: selectedTabId,
      };
    } else {
      payload = {
        role_id: inputsData?.role?.value || null,
        category_id: inputsData?.category?.value || null,
        transaction_type_id: inputsData?.transaction?.value || null,
        api_version_id: inputsData?.api?.value || null,
        stage_id: selectedTabId,
      };
    }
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
      setInterestData({
        isBetaProdDisable: data.isBetaProdDisable,
        isPreProdDisable: data.isPreProdDisable,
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
    setEnvirornmentAccessPopup((prev) => !prev);
  };

  // Handle form input changes
  const handleInputs = (e) => {
    const _inputsData = { ...inputsData };
    if (e.target.name === "environment") {
      _inputsData.env_request_type = "";
    }
    setInputsData({ ..._inputsData, [e.target.name]: e.target.value });
  };

  // Handle dropdown input changes
  const handleDropdown = (selectedOption, name) => {
    const _updatedData = {
      ...inputsData,
      [name]: selectedOption,
    };
    if (name === "role") {
      _updatedData.category = {};
      _updatedData.transaction = {};
      _updatedData.api = {};
    } else if (name === "category") {
      _updatedData.transaction = {};
      _updatedData.api = {};
    } else if (name === "transaction") {
      _updatedData.api = {};
    }

    setInputsData(_updatedData);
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
      !inputsData?.subscriber_url?.trim() ||
      // !inputsData?.tsp_organisation_name?.trim() ||
      !inputsData?.env_request_type
    ) {
      error = true;
    }
    if (selectedTabId === 2) {
      if (
        !inputsData?.environment ||
        ((inputsData?.environment === "pre-prod" ||
          inputsData?.environment === "beta-prod") &&
          (!inputsData?.category?.value ||
            !inputsData?.transaction?.value ||
            !inputsData?.api?.value))
      ) {
        error = true;
      }
    }
    return error;
  };

  // Submit the form
  const submitForm = async () => {
    if (!errorPresentCheck()) {
      let stageId;
      if (selectedTabId === 0) {
        stageId = 0;
      } else if (selectedTabId === 1) {
        stageId = 1;
      } else {
        const selectedStage = metaData?.staging?.find(
          (data) =>
            data?.label?.toLowerCase() === inputsData?.environment.toLowerCase()
        );
        stageId = selectedStage ? +selectedStage?.value : null;
      }

      const payload = {
        stage_id: stageId,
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
      const data = await apiCallPost(
        URLS.CREATE_ENVIRONMENT_ACCESS,
        payload,
        true
      );
      if (data?.data?.status === "success") {
        getEnvAccessList();
        handleAccessRequest();
        ToastMessages(data?.data?.data?.message || "Success", true, "Success");
      }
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
            {selectedTabId === 2 && (
              <div className="mb-[32px] border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap justify-between">
                <div className="relative py-12p mx-12p ">
                  <div className="text-sm flex cursor-pointer">
                    <span className="text-[#838383] font-normal mr-10p shrink-0">
                      Role:
                    </span>
                    <span className="block font-bold text-[#484D68]">
                      {interestLevelData?.role_name ||
                        interestLevelData?.role_title}
                    </span>
                  </div>
                </div>
                <div className="relative py-12p mx-12p ">
                  <div className="text-sm flex cursor-pointer">
                    <span className="text-[#838383] font-normal mr-10p shrink-0">
                      Domain:
                    </span>
                    <span className="block font-bold text-[#484D68]">
                      {interestLevelData?.category_name ||
                        interestLevelData?.category_title}
                    </span>
                  </div>
                </div>
                <div className="relative py-12p mx-12p ">
                  <div className="text-sm flex cursor-pointer">
                    <span className="text-[#838383] font-normal mr-10p shrink-0">
                      Transaction Type:
                    </span>
                    <span className="block font-bold text-[#484D68]">
                      {interestLevelData?.transaction_type_name ||
                        interestLevelData?.transaction_type_title}
                    </span>
                  </div>
                </div>
                <div className="relative py-12p mx-12p ">
                  <div className="text-sm flex cursor-pointer">
                    <span className="text-[#838383] font-normal mr-10p shrink-0">
                      API:
                    </span>
                    <span className="block font-bold text-[#484D68]">
                      {interestLevelData?.api_version_name ||
                        interestLevelData?.api_version_title}
                    </span>
                  </div>
                </div>
              </div>
            )}
            {selectedTabId === 2 && (
              <div className="text-sm font-bold text-colorGrey mb-12p">
                Please Select the Enviroment
              </div>
            )}
            {selectedTabId === 2 && (
              <div className="flex gap-x-8p mb-2">
                {!interestData?.isPreProdDisable && (
                  <div
                    className={`border rounded-lg py-10p px-12p ${
                      inputsData?.environment === "pre-prod"
                        ? ` bg-bgDarkBlue/10 border-colorDarkBlue`
                        : "border-colorGrey/20"
                    }`}
                  >
                    <RadioboxInput
                      name="environment"
                      value="pre-prod"
                      label="Pre-Prod"
                      id="pre-prod"
                      checked={inputsData?.environment === "pre-prod"}
                      onChange={(e) => handleInputs(e)}
                    />
                  </div>
                )}
                {!interestData?.isBetaProdDisable && (
                  <div
                    className={`border rounded-lg py-10p px-12p ${
                      inputsData?.environment === "beta-prod"
                        ? ` bg-bgDarkBlue/10 border-colorDarkBlue`
                        : "border-colorGrey/20"
                    }`}
                  >
                    <RadioboxInput
                      name="environment"
                      value="beta-prod"
                      label="Prod"
                      id="beta-prod"
                      checked={inputsData?.environment === "beta-prod"}
                      onChange={(e) => handleInputs(e)}
                    />
                  </div>
                )}
              </div>
            )}

            {selectedTabId === 1 && (
              <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                <TextInput
                  label="Name of Entity "
                  name="name"
                  validationType="name"
                  value={inputsData?.name}
                  disable={true}
                  onChange={(e) => {
                    handleInputs(e);
                  }}
                  errorMessage="Please enter valid name"
                  required={true}
                />
                <TextInput
                  label="Entity SPOC email Address "
                  name="email"
                  validationType="email"
                  value={inputsData?.email}
                  disable={true}
                  onChange={(e) => {
                    handleInputs(e);
                  }}
                  errorMessage="Please enter valid email"
                  required={true}
                />
              </div>
            )}
            {selectedTabId === 1 && (
              <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                <DropdownInput
                  title="Role"
                  name="role"
                  placeholder="Role"
                  value={inputsData?.role}
                  options={metaData?.roleOptions}
                  className=""
                  onChange={(selectedOption) =>
                    handleDropdown(selectedOption, "role")
                  }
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
                  onChange={(selectedOption) =>
                    handleDropdown(selectedOption, "category")
                  }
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
                  onChange={(selectedOption) =>
                    handleDropdown(selectedOption, "transaction")
                  }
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
                  onChange={(selectedOption) =>
                    handleDropdown(selectedOption, "api")
                  }
                  required={envRequired}
                  validateSelf={envRequired}
                />
              </div>
            )}
            <div>
              <div className="text-sm font-bold text-colorGrey mb-12p">
                Please select Request Type
                <sup className="text-errorColor font-normal">*</sup>
              </div>
              <div className="mb-2">
                <div
                  className={`flex gap-x-8p flex-wrap ${
                    inputsData?.environment === "beta-prod" &&
                    interestLevelData?.onboarding_stage !== 3 &&
                    interestLevelData?.onboarding_stage !== 4 &&
                    "disable"
                  }`}
                >
                  {selectedTabId === 1 && (
                    <div
                      className={`border rounded-lg py-10p px-12p flex-[0_0_215px] md:flex-[0_0_auto] mb-1 md:mb-0 ${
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
                  )}
                  <div
                    className={`border rounded-lg py-10p px-12p flex-[0_0_215px] md:flex-[0_0_auto] mb-1 md:mb-0 ${
                      inputsData?.env_request_type === "2"
                        ? ` bg-bgDarkBlue/10 border-colorDarkBlue`
                        : "border-colorGrey/20"
                    }`}
                  >
                    <RadioboxInput
                      name="env_request_type"
                      value="2"
                      label="Domain Add"
                      id="2"
                      checked={inputsData?.env_request_type === "2"}
                      onChange={(e) => handleInputs(e)}
                    />
                  </div>
                  <div
                    className={`border rounded-lg py-10p px-12p flex-[0_0_215px] md:flex-[0_0_auto] ${
                      inputsData?.env_request_type === "3"
                        ? ` bg-bgDarkBlue/10 border-colorDarkBlue`
                        : "border-colorGrey/20"
                    }`}
                  >
                    <RadioboxInput
                      name="env_request_type"
                      value="3"
                      label="Subscriber Id change"
                      id="3"
                      checked={inputsData?.env_request_type === "3"}
                      onChange={(e) => handleInputs(e)}
                    />
                  </div>
                </div>
                {inputsData?.environment === "beta-prod" &&
                  interestLevelData?.onboarding_stage !== 3 &&
                  interestLevelData?.onboarding_stage !== 4 && (
                    <div className="text-errorColor">
                      {" "}
                      This action is allowed only if the integration status is
                      in “LIVE(UO)” or “Live”
                    </div>
                  )}
              </div>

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
            </div>
            <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-3">
              <TextInput
                label="Share TSP Name (If any)"
                className=""
                name="tsp_organisation_name"
                validationType=""
                value={inputsData?.tsp_organisation_name}
                onChange={(e) => {
                  handleInputs(e);
                }}
                errorMessage="Please enter valid data"
                required={false}
              />

              {/* <div className="text-sm font-bold text-colorGrey mb-12p">
                Subscriber Id to be whitelisted{" "}
                <sup className="text-errorColor font-normal">*</sup>{" "}
                <span className="relative tooltip-wrap">
                  <InfoIcon width="20" height="20" className="cursor-pointer" />
                  <span className="tooltip-wrap-inner z-10 hidden px-8p py-8p text-center text-white bg-bgBlue rounded-[4px] w-[220px] text-xs font-normal absolute">
                    Network Participant (NP) shall have a valid domain
                    (FQDN/DNS) name. This becomes part of your subscriber ID
                    (subscriber_id). eg:{" "}
                    <a
                      href="https://www.prod.ondcapp.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      prod.ondcapp.com
                    </a>
                    <span className="tooltip-arrow"></span>
                  </span>
                </span>
              </div> */}

              <TextInput
                className=""
                name="subscriber_id"
                label="Subscriber Id to be whitelisted"
                validationType="fqdn"
                value={inputsData?.subscriber_id}
                onKeyDown={(evt) => [","] == evt.key && evt.preventDefault()}
                onChange={(e) => {
                  handleInputs(e);
                }}
                errorMessage="Please enter valid subscriber id"
                required={true}
              />
              {/* <div className="text-sm font-bold text-colorGrey mb-12p">
                Subscriber URL to be whitelisted{" "}
                <sup className="text-errorColor font-normal">*</sup>{" "}
                <span className="relative tooltip-wrap">
                  <InfoIcon width="20" height="20" className="cursor-pointer" />
                  <span className="tooltip-wrap-inner z-10 hidden px-8p py-8p text-center text-white bg-bgBlue rounded-[4px] w-[220px] text-xs font-normal absolute">
                    Relative path to the subscriber ID eg:{" "}
                    <a
                      href="https://prod.ondcapp.com/zzz"
                      target="_blank"
                      rel="noreferrer"
                    >
                      https://prod.ondcapp.com/zzz
                    </a>
                    <span className="tooltip-arrow"></span>
                  </span>
                </span>
              </div> */}
              <TextInput
                label="Subscriber URL to be whitelisted"
                className=""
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

export default CreateEnvAccessRequestPopup;
