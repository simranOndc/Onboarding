import { useEffect, useState } from "react";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import RadioboxInput from "../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { ToastMessages } from "../../../common/ToastMessages";
import { apiCallPost } from "../../../utils/api";
import { emailPattern } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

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

const EnvirornmentAccessPopup = ({ handleAccessRequest }) => {
  const [inputsData, setInputsData] = useState(initialData);
  const [metaData, setMetaData] = useState({});

  // Effect to add/remove a class to the body to prevent scrolling when the popup is open
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Effect to fetch data whenever certain form fields change
  useEffect(() => {
    getData();
  }, [inputsData?.role, inputsData?.category, inputsData?.transaction]);

  // Function to fetch metadata for the form fields
  const getData = async () => {
    const payload = {
      role_id: inputsData?.role?.value || null,
      category_id: inputsData?.category?.value || null,
      transaction_type_id: inputsData?.transaction?.value || null,
      api_version_id: inputsData?.api?.value || null,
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
    }
  };

  // Handler to update form data when an input field changes
  const handleInputs = (e) => {
    setInputsData({ ...inputsData, [e.target.name]: e.target.value });
  };

  // Handler to update the domain selection when a checkbox is checked/unchecked
  const handleCheckBox = (e) => {
    let _domain = inputsData?.domain;
    const value = +e.target.value;
    if (_domain.includes(value)) {
      _domain = _domain.filter((data) => data !== value);
    } else {
      _domain.push(value);
    }
    setInputsData({ ...inputsData, domain: _domain });
  };

  // Handler to update form data when a dropdown value is selected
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

  // Function to check if any form errors are present
  const errorPresentCheck = () => {
    let error = false;
    if (
      !inputsData?.environment ||
      !inputsData?.name ||
      !inputsData?.email ||
      !emailPattern.test(inputsData?.email) ||
      !inputsData?.role?.value ||
      !inputsData?.domain?.length ||
      !inputsData?.subscriber_id ||
      !inputsData?.subscriber_url ||
      !inputsData?.tsp_organisation_name
    ) {
      error = true;
    }
    if (
      inputsData?.environment === "pre-prod" ||
      inputsData?.environment === "beta-prod"
    ) {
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

  // Function to submit the form data
  const submitForm = async () => {
    if (!errorPresentCheck()) {
      const selectedStage = metaData?.staging?.find(
        (data) =>
          data?.label?.toLowerCase() === inputsData?.environment.toLowerCase()
      );
      const payload = {
        stage_id: +selectedStage?.value,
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
      };
      const data = await apiCallPost(
        URLS.CREATE_ENVIRONMENT_ACCESS,
        payload,
        true
      );
      if (data?.data?.status === "success") {
        handleAccessRequest();
        ToastMessages(data?.data?.data?.message || "Success", true, "Success");
      }
    }
  };

  // Conditional to check if specific fields are required based on the environment
  const envRequired =
    inputsData?.environment === "pre-prod" ||
    inputsData?.environment === "beta-prod";
  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60"
      onClick={handleAccessRequest}
    >
      <div
        className="max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full md:max-w-[514px] lg:max-w-[1120px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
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
          <div className="px-24p pt-24p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="text-sm font-bold text-colorGrey mb-12p">
              Please Select the Enviroment
            </div>
            <div className="flex gap-x-8p mb-2">
              <div
                className={`border rounded-lg py-10p px-12p ${
                  inputsData?.environment === "staging"
                    ? ` bg-bgDarkBlue/10 border-colorDarkBlue`
                    : "border-colorGrey/20"
                }`}
              >
                <RadioboxInput
                  name="environment"
                  value="staging"
                  label="Staging"
                  id="staging"
                  checked={inputsData?.environment === "staging"}
                  onChange={(e) => handleInputs(e)}
                />
              </div>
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
                  label="Beta-Prod"
                  id="beta-prod"
                  checked={inputsData?.environment === "beta-prod"}
                  onChange={(e) => handleInputs(e)}
                />
              </div>
            </div>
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
            <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              <DropdownInput
                name="role"
                placeholder="Role"
                title="Role"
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
                name="category"
                placeholder="Domain"
                title="Domain"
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
                name="transactionType"
                placeholder="Transaction Type"
                title="Transaction Type"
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
                name="api"
                placeholder="API"
                title="API"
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
            <div>
              <div className="text-sm font-bold text-colorGrey mb-12p">
                Please select the domain(s) to subscribe
              </div>
              {metaData?.domainOptions?.map((data, index) => {
                return (
                  <CheckboxInput
                    key={data.value}
                    className="flex text-sm text-blue mb-1"
                    name={`domain${index}`}
                    label={data.label}
                    value={+data.value}
                    checked={inputsData?.domain.includes(+data.value)}
                    onChange={(e) => {
                      handleCheckBox(e);
                    }}
                  />
                );
              })}
            </div>
            <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 xl:grid-cols-1">
              <TextInput
                className=""
                label="Share TSP Name (If any)"
                name="tsp_organisation_name"
                validationType="name"
                value={inputsData?.tsp_organisation_name}
                onChange={(e) => {
                  handleInputs(e);
                }}
                errorMessage="Please enter valid data"
                required={true}
              />

              <TextInput
                className=""
                label="Subscriber Id to be whitelisted"
                name="subscriber_id"
                validationType="name"
                value={inputsData?.subscriber_id}
                onChange={(e) => {
                  handleInputs(e);
                }}
                errorMessage="Please enter valid subscriber id"
                required={true}
              />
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

export default EnvirornmentAccessPopup;
