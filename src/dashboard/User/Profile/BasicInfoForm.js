import moment from "moment/moment";
import { useContext, useEffect, useState } from "react";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import DeleteIconOutline from "../../../common/icons/DeleteIconOutline";
import EditIcon from "../../../common/icons/EditIcon";
import InfoIcon from "../../../common/icons/InfoIcon";
import PlusIcon from "../../../common/icons/PlusIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import {
  checkValidation,
  INDIAN_COUNTRY_CODE,
  isEmpty,
  numberPattern,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import AreaOfOperation from "./AreaOfOperation";
import PanVerifyPopup from "./PanVerifyPopup";
import { tailwindClass } from "./tailwindClasses";
import {
  getBasicFieldsJSON,
  makePayloadFieldsInJS,
  showInput,
  TIN_NUMBER_OBJ,
} from "./utils";

const InitialOperationObj = {
  all_states_cities: "",
  operation_country: "",
  operation_states: "",
  operation_cities: "",
  cityOptions: [],
};

const BasicInfoForm = ({
  setOrganisationID,
  organisationID,
  orgNameUpdated,
  updateOrgName,
  getTabData,
  getRoleSpecific,
}) => {
  const permission =
    useContext(PermissionContext)?.accessPermissions?.["manage-profile"];
  const userAccess = +permission?.basicInfo === 1 ? true : false;
  const [jsonData, setJsonData] = useState([]);
  const [fieldsData, setFieldsData] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(false);
  const [editForm, setEditForm] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const [initialData, setInitialData] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [showHeading, setShowHeading] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [addressLength, setAddressLength] = useState(1);
  const [gstLength, setGstLength] = useState(1);
  const [panVerifyPopup, setPanVerifyPopup] = useState(false);
  const [verifyData, setVerifyData] = useState({});
  const [consentCheck, setConsentCheck] = useState(false);
  const [basicResponse, setBasicResponse] = useState({});
  const [operationData, setOperationData] = useState([
    { ...InitialOperationObj },
  ]);
  const [initialOperationData, setInitialOperationData] = useState([
    { ...InitialOperationObj },
  ]);

  useEffect(() => {
    getField();
  }, [orgNameUpdated]);

  useEffect(() => {
    const _fields = [...fieldsData];

    if (_fields?.[0]?.fields?.[10]) {
      _fields[0].fields[10].disable = _fields[0]?.fields[9]?.value == 1;
      _fields[0].fields[11].disable = _fields[0]?.fields[9]?.value == 1;
      if (_fields[0]?.fields[9]?.value == 1) {
        _fields[0].fields[10].value = [];
        _fields[0].fields[11].value = [];
      }
      setFieldsData(_fields);
    }
  }, [fieldsData[0]?.fields[9]?.value]);

  const getField = async () => {
    const data = await getBasicFieldsJSON();
    setJsonData(JSON.parse(JSON.stringify(data)));
    getProfileBasicInfoData(data);
  };

  const getStates = async (country_id) => {
    const payload = {
      countryId: country_id || INDIAN_COUNTRY_CODE,
    };
    const data = await apiCallPost(URLS.POST_STATE_LISTING, payload, true);
    if (data.data.status === "success") {
      return data.data.data;
    } else {
      return [];
    }
  };
  const getCities = async (state_id = []) => {
    const payload = {
      stateId: state_id,
    };
    const data = await apiCallPost(URLS.POST_CITIES_LIST, payload, true);
    if (data.data.status === "success") {
      return data.data.data;
    } else {
      return [];
    }
  };

  const updateObjByGetData = (field, obj, statesOptions, section) => {
    let apiValue = obj[field.key] || field.value;
    if (section?.addressObj) {
      apiValue = obj?.addresses?.[section.id]?.[field.key] || field.value;
    } else if (section?.gstObject) {
      apiValue = obj?.gst?.[section.id]?.[field.key];
    }
    let options = field.key === "state_id" ? statesOptions : field.options;
    if (field.key === "year_of_incorporation" && obj[field.key]) {
      const year = obj[field.key];
      apiValue = moment(year?.toString()).toDate();
    }
    if (field.type === "dropdown") {
      if (field.nested && apiValue) {
        // apiValue = apiValue;
      } else if (field.multiSelect && apiValue) {
        let newValue = [];
        options.forEach((d) => {
          const present = apiValue.find((a) => +a === +d.value);
          if (present) {
            newValue.push(d);
          }
        });
        apiValue = newValue;
      } else if (section?.addressObj) {
        apiValue = obj?.addresses?.[section?.id]?.[field.key]
          ? options?.find((d) => d.value == apiValue)
          : apiValue;
      } else if (section?.gstObject) {
        apiValue = obj?.gst?.[section.id]?.[field.key]
          ? options?.find((d) => d.value == apiValue)
          : apiValue;
      } else {
        apiValue = obj[field.key]
          ? options?.find((d) => d.value == apiValue)
          : apiValue;
      }
    }
    if (field.key === "certificate_of_incorporation_document") {
      if (!obj.certificate_of_incorporation_document_url) {
        apiValue = [];
      }
    }
    if (field.key === "udhyam_registration_document") {
      if (!obj.udhyam_registration_document_url) {
        apiValue = [];
      }
    }
    if (field.key === "kyc_attachment_1") {
      if (!obj.kyc_attachment_url_1) {
        apiValue = [];
      }
    }
    // if (field.key === "kyc_attachment_2") {
    //   if (!obj.kyc_attachment_url_2) {
    //     apiValue = [];
    //   }
    // }
    if (field.type === "text") {
      if (field.key === "state_id") {
        const match = options?.find((d) => d.value == apiValue);
        apiValue = match?.label || "";
      } else {
        apiValue = apiValue ? apiValue?.trim() : "";
      }
    }

    if (field.key === "pan_number") {
      field.verified = obj?.pan_verified;
    }

    if (field.key === "gst_number") {
      field.verified = obj?.gst?.[section.id]?.gst_verified;
    }

    return {
      ...field,
      value: apiValue,
      options: options,
    };
  };

  const getProfileBasicInfoData = async (fieldJSON) => {
    const data = await apiCallPost(URLS.GET_PROFILE_BASIC_INFO_DATA, {}, true);
    if (data?.data?.status === "success") {
      const _fieldJSON = JSON.parse(JSON.stringify(fieldJSON));
      const obj = data?.data?.data;
      setConsentCheck(obj?.consent ? true : false);
      if (obj?.tin_number) {
        _fieldJSON[3].fields = [TIN_NUMBER_OBJ];
      }
      if (obj?.area_of_operations?.length) {
        //setting area of operation Data
        const area_of_operations = [];
        for (let i = 0; i < obj?.area_of_operations.length; i++) {
          const element = obj?.area_of_operations[i];
          if (
            element?.operation_cities?.value &&
            element?.operation_states?.value
          ) {
            const cityOptions = await getCities(
              (element?.operation_states || []).map((a) => a.value)
            );
            area_of_operations.push({ ...element, cityOptions });
          } else {
            area_of_operations.push(element);
          }
        }
        setOperationData(area_of_operations);
        setInitialOperationData(JSON.parse(JSON.stringify(area_of_operations)));
      }
      if (obj?.addresses?.length > 1) {
        setAddressLength(obj?.addresses?.length);
        let lastAddressIndex = 1;
        const addObj = fieldJSON[lastAddressIndex];
        for (let i = 1; i < obj?.addresses?.length; i++) {
          _fieldJSON.splice(lastAddressIndex + 1, 0, {
            ...addObj,
            mainAddress: false,
            title: `Registered Address ${i + 1}`,
            id: i,
            fields: addObj.fields.map((data) => {
              return { ...data, value: "", required: false };
            }),
          });
          lastAddressIndex++;
        }
      }
      if (obj?.gst?.length > 1) {
        setGstLength(obj?.gst?.length);
        let lastGstIndex = _fieldJSON.findIndex((p) => p.mainGST);
        //adding objects in JSON for multiple GST.
        const gstObj = _fieldJSON[lastGstIndex];
        for (let i = 1; i < obj?.gst?.length; i++) {
          _fieldJSON.splice(lastGstIndex + 1, 0, {
            ...gstObj,
            mainGST: false,
            title: `GST Details ${i + 1}`,
            id: i,
            fields: gstObj.fields.map((data) => {
              return {
                ...data,
                name:
                  data.key === "gst_number"
                    ? `GSTIN-${gstLength + 1}`
                    : data.name,
              };
            }),
          });
          lastGstIndex++;
        }
      }

      if (obj.is_submitted) {
        setSubmitStatus(true);
      }
      setOrganisationID(obj.organisation_id || "");
      let statesOptions = [];
      statesOptions = await getStates(obj?.addresses[0]?.country_id);
      let stateOption2 = [];
      if (obj?.addresses?.length > 1) {
        stateOption2 = await getStates(obj?.addresses[1]?.country_id);
      }
      //4 is index of State || 5 is index of pincode
      for (let i = 0; i < obj?.addresses?.length; i++) {
        if (obj?.addresses[i]?.country_id === INDIAN_COUNTRY_CODE) {
          _fieldJSON[i + 1].fields[4].type = "dropdown";
          _fieldJSON[i + 1].fields[5].validation = "pincode";
          delete _fieldJSON[i + 1].fields[5].maxLength;
        } else {
          _fieldJSON[i + 1].fields[4].type = "text";
          _fieldJSON[i + 1].fields[5].validation = "alpha";
          _fieldJSON[i + 1].fields[5].maxLength = 30;
        }
      }
      const updatedField = _fieldJSON.map((section) => {
        return {
          ...section,
          address_id: section.addressObj
            ? obj?.addresses?.[section.id]?.address_id
            : "",
          fields: section.fields.map((field) => {
            const updatedObj = updateObjByGetData(
              field,
              obj,
              section.id === 1 ? stateOption2 : statesOptions,
              section
            );
            return updatedObj;
          }),
        };
      });
      setFieldsData([]);
      setTimeout(() => {
        setInitialData(JSON.parse(JSON.stringify(updatedField)));
        setFieldsData(updatedField);
        setBasicResponse(obj);
      }, 0);
    } else {
      setFieldsData(fieldJSON);
    }
  };

  const handleChange = async (e, parentIndex, selectedInputIndex, data) => {
    const value = e.target
      ? e.target.name == "All States/Cities"
        ? e.target.checked
          ? 1
          : 0
        : e.target.value
      : e;
    const maxLength = data?.maxLength || null;
    const _fields = [...fieldsData];
    const selectedObj = _fields[parentIndex].fields[selectedInputIndex];
    if (maxLength) {
      if (value.length > maxLength) return;
    }
    if (
      ((data?.key === "pin_code" &&
        _fields[parentIndex].fields[3]?.value?.value === INDIAN_COUNTRY_CODE) ||
        data?.key === "duns_number") &&
      !numberPattern.test(value)
    )
      return;
    if (
      (data.key === "gst_number" ||
        data.key === "pan_number" ||
        data.key === "udhyam_number") &&
      value
    ) {
      selectedObj.value = value?.toUpperCase();
    } else {
      selectedObj.value = value;
    }
    if (data.key === "pan_number") {
      const verified =
        value === basicResponse.pan_number &&
        _fields[parentIndex].fields[selectedInputIndex + 1].value ===
          basicResponse.pan_name;
      selectedObj.verified = verified;
    }
    if (data.key === "gst_number") {
      const section = _fields[parentIndex];
      const verified =
        value === basicResponse?.gst?.[section.id]?.gst_number &&
        _fields[parentIndex].fields[selectedInputIndex + 1].value ===
          basicResponse?.gst?.[section.id]?.gst_name;
      selectedObj.verified = verified;
    }
    if (data.key === "pan_name") {
      const verified =
        value === basicResponse.pan_name &&
        _fields[parentIndex].fields[selectedInputIndex - 1].value ===
          basicResponse.pan_number;
      _fields[parentIndex].fields[selectedInputIndex - 1].verified = verified;
    }
    if (data.key === "gst_name") {
      const section = _fields[parentIndex];
      const verified =
        value === basicResponse?.gst?.[section.id]?.gst_name &&
        _fields[parentIndex].fields[selectedInputIndex - 1].value ===
          basicResponse?.gst?.[section.id]?.gst_number;
      _fields[parentIndex].fields[selectedInputIndex - 1].verified = verified;
    }
    if (selectedObj.key === "country_id") {
      _fields[parentIndex].fields[4].value = "";
      _fields[parentIndex].fields[5].value = "";
      if (value?.value === INDIAN_COUNTRY_CODE) {
        let statesOptions = await getStates(e.value);
        _fields[parentIndex].fields[4].options = statesOptions;
        _fields[parentIndex].fields[4].type = "dropdown";
        _fields[parentIndex].fields[5].validation = "pincode";
        delete _fields[parentIndex].fields[5].maxLength;
      } else {
        _fields[parentIndex].fields[4].type = "text";
        _fields[parentIndex].fields[5].validation = "alpha";
        _fields[parentIndex].fields[5].maxLength = 30;
      }
    }
    setDisableButton(false);
    setFieldsData(_fields);
  };

  const validateButton = (save) => {
    let errorPresent = false;
    fieldsData.forEach((section) => {
      section.fields.forEach((field) => {
        if (
          save ? !isEmpty(field.value) : field.required || !isEmpty(field.value)
        ) {
          if (field.type === "dropdown" && !save) {
            if (
              field.multiSelect ? !field?.value?.length : !field?.value?.value
            ) {
              errorPresent = true;
            }
          } else if (checkValidation(field.validation, field.value)) {
            errorPresent = true;
          }
        }
      });
    });

    return errorPresent;
  };

  const makeAreaOfOperationPayload = () => {
    let _operationData = [...operationData];
    const _operation = [];
    _operationData.forEach((data) => {
      if (data?.operation_country) {
        _operation.push({
          all_states_cities: data?.all_states_cities || 0,
          operation_country: data?.operation_country?.value,
          operation_states: Array.isArray(data?.operation_states)
            ? data?.operation_states.map((d) => d.value)
            : data?.operation_states
            ? [data?.operation_states]
            : null,
          operation_cities: Array.isArray(data?.operation_cities)
            ? data?.operation_cities.map((d) => d.value)
            : data?.operation_cities
            ? [data?.operation_cities]
            : null,
        });
      }
    });
    return _operation;
  };

  const saveForm = async () => {
    const error = validateButton("save");
    if (!error) {
      const { payload, formDataPayload } = makePayloadFieldsInJS(fieldsData);
      payload.area_of_operations = makeAreaOfOperationPayload();
      payload.consent = consentCheck ? 1 : 0;
      const fileData = await fileCallPost(
        URLS.SAVE_PROFILE_BASIC_INFO_FILE,
        formDataPayload,
        true
      );
      if (fileData?.data?.status === "success") {
        //calling main api if file is uploaded successfully
        const data = await apiCallPost(
          URLS.SAVE_PROFILE_BASIC_INFO,
          payload,
          true
        );
        if (data?.data?.status === "success") {
          updateOrgName();
          getTabData();
          getProfileBasicInfoData(jsonData);
          setAddressLength(1);
          setGstLength(1);
          setIsSuccess(true);
          setShowMsg(data?.data?.data?.message);
          setShowHeading("Saved successfully!");
          setDisableButton(true);
        }
      }
    }
  };

  const submitForm = async () => {
    const error = validateButton();
    if (!error) {
      const { payload, formDataPayload } = makePayloadFieldsInJS(fieldsData);
      payload.area_of_operations = makeAreaOfOperationPayload();
      payload.consent = consentCheck ? 1 : 0;
      const fileData = await fileCallPost(
        URLS.SUBMIT_PROFILE_BASIC_INFO_FILE,
        formDataPayload,
        true
      );
      if (fileData?.data?.status === "success") {
        //calling main api if file is uploaded successfully
        const data = await apiCallPost(
          URLS.SUBMIT_PROFILE_BASIC_INFO,
          payload,
          true
        );
        if (data?.data?.status === "success") {
          updateOrgName();
          getTabData();
          getProfileBasicInfoData(jsonData);
          setAddressLength(1);
          setGstLength(1);
          getRoleSpecific();
          setIsSuccess(true);
          setShowMsg(data?.data?.data?.message);
          setShowHeading(
            submitStatus ? "Updated successfully!" : "Submitted successfully!"
          );
          setEditForm(false);
        }
      }
    }
  };

  const addAddressRow = () => {
    if (addressLength >= 2) return;
    const _fieldJSON = [...fieldsData];
    const mainAddressIndex = 1;
    const addObj = _fieldJSON[mainAddressIndex];
    _fieldJSON.splice(addressLength + mainAddressIndex, 0, {
      ...addObj,
      address_id: "",
      fields: addObj.fields.map((data) => {
        return { ...data, value: "", required: false };
      }),
      mainAddress: false,
      title: `Registered Address ${addressLength + 1}`,
      id: addressLength,
    });
    setAddressLength((prv) => prv + 1);
    setFieldsData(_fieldJSON);
  };

  const removeAddressRow = (index) => {
    const _fieldJSON = [...fieldsData];
    _fieldJSON.splice(index, 1);
    setAddressLength((prv) => prv - 1);
    setFieldsData(_fieldJSON);
  };
  const addGSTRow = () => {
    if (gstLength >= 2) return;
    const _fieldJSON = [...fieldsData];
    const mainGstIndex = _fieldJSON.findIndex((p) => p.mainGST);
    const addObj = _fieldJSON[mainGstIndex];
    _fieldJSON.splice(gstLength + mainGstIndex, 0, {
      ...addObj,
      fields: addObj.fields.map((data) => {
        return {
          ...data,
          value: "",
          name:
            data.key === "gst_number" ? `GSTIN-${gstLength + 1}` : data.name,
        };
      }),
      mainGST: false,
      title: `GST Details ${gstLength + 1}`,
      id: gstLength,
    });
    setGstLength((prv) => prv + 1);
    setFieldsData(_fieldJSON);
  };

  const removeGSTRow = (index) => {
    const _fieldJSON = [...fieldsData];
    _fieldJSON.splice(index, 1);
    setGstLength((prv) => prv - 1);
    setFieldsData(_fieldJSON);
  };

  const verifyInput = (data, section, parentIndex, index) => {
    setVerifyData({ data, fields: section.fields, parentIndex, index });
    if (data.key === "pan_number") {
      setPanVerifyPopup(true);
      return;
    }
    if (data.key === "gst_number") {
      verifyGstCall(data, section, parentIndex, index);
    }
    return;
  };

  const verifyGstCall = async (data, section, parentIndex, index) => {
    const fields = section.fields;
    const payload = {
      organisation_id: organisationID,
      gst_number: data?.value,
      gst_name: fields?.[1]?.value,
      gst_address: fields?.[2]?.value,
      old_gst_number: basicResponse?.gst?.[section.id]?.gst_number,
    };
    const res = await apiCallPost(URLS.VERIFY_GST, payload, true);
    if (res?.data?.status === "success") {
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
      const _fields = [...fieldsData];
      const selectedObj = _fields[parentIndex].fields[index];
      selectedObj.verified = true;
      setFieldsData(_fields);
    }
  };

  const verifyPanCall = async (dob) => {
    if (!dob) return;
    const payload = {
      organisation_id: organisationID,
      pan_number: verifyData?.data?.value,
      pan_dob: moment(dob).format("DD/MM/YYYY"),
      pan_name: verifyData?.fields?.[1]?.value,
    };
    const data = await apiCallPost(URLS.VERIFY_PAN, payload, true);
    if (data?.data?.status === "success") {
      setPanVerifyPopup(false);
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
      const _fields = [...fieldsData];
      const selectedObj =
        _fields[verifyData?.parentIndex].fields[verifyData?.index];
      selectedObj.verified = true;
      setFieldsData(_fields);
    }
  };

  return (
    <>
      {panVerifyPopup ? (
        <PanVerifyPopup
          handleClosePopup={() => setPanVerifyPopup(false)}
          saveHandler={verifyPanCall}
        />
      ) : (
        ""
      )}
      <div className="min-h-[500px]">
        {(fieldsData || []).map((section, index) => {
          let classHead = section.normalHeading
            ? "flex justify-between mb-22p text-sm font-normal text-colorDarkGrey"
            : `flex justify-between ${tailwindClass.basicInfoForm_heading} ${
                section.title.includes("Registered") ||
                section.title.includes("GST") ||
                section.title === "Documents required for KYC of Participant"
                  ? "text-sm text-colorGrey"
                  : "text-colorLightBlack"
              }`;
          if (section?.guidance_tooltip) {
            classHead = classHead + " !mb-[14px]";
          }
          const enableButtons = !submitStatus || editForm;
          return (
            <>
              <div className={classHead} id={section?.id ? section?.id : ""}>
                <span>
                  {section.title}
                  {section.tooltip && (
                    <span
                      className="cursor-pointer ml-[8px] "
                      onClick={() => ToastMessages(section.tooltip, true, "")}
                    >
                      <InfoIcon width={18} height={18} />
                    </span>
                  )}
                </span>
                {index === 0 && submitStatus && !editForm && (
                  <span
                    onClick={() => setEditForm(true)}
                    className={`cursor-pointer ${!userAccess && "disable"}`}
                  >
                    <EditIcon />
                  </span>
                )}
                {section.mainAddress && addressLength < 2 ? (
                  <span
                    onClick={() => addAddressRow()}
                    className={`cursor-pointer flex items-center text-xs font-bold text-colorDarkBlue ${
                      !enableButtons && "disable"
                    }`}
                  >
                    <PlusIcon color="#00AEEF" className="shrink-0 mr-4p" />
                    Add Another Address
                  </span>
                ) : (
                  ""
                )}
                {section.addressObj && !section.mainAddress ? (
                  <span
                    onClick={() => removeAddressRow(index)}
                    className={`cursor-pointer ml-8p ${
                      !enableButtons && "disable"
                    }`}
                  >
                    <DeleteIconOutline color="#E12E2E" width="20" height="20" />
                  </span>
                ) : (
                  ""
                )}
                {section.mainGST && gstLength < 2 ? (
                  <span
                    onClick={() => addGSTRow()}
                    className={`cursor-pointer flex items-center text-xs font-bold text-colorDarkBlue ${
                      !enableButtons && "disable"
                    }`}
                  >
                    <PlusIcon color="#00AEEF" className="shrink-0 mr-4p" />
                    Add Another GST
                  </span>
                ) : (
                  ""
                )}
                {section.gstObject && !section.mainGST ? (
                  <span
                    onClick={() => removeGSTRow(index)}
                    className={`cursor-pointer ml-8p ${
                      !enableButtons && "disable"
                    }`}
                  >
                    <DeleteIconOutline color="#E12E2E" width="20" height="20" />
                  </span>
                ) : (
                  ""
                )}
              </div>
              {section?.guidance_tooltip && (
                <div className="mb-[14px]">
                  <span className="mr-[5px]">
                    <InfoIcon width={18} height={18} />
                  </span>
                  <span className="text-sm">
                    Please refer to the attached{" "}
                    <a
                      href="/pdf/guidance_doc_ONDC_NP_uploading_KYC_doc.pdf"
                      download
                      className="cursor-pointer text-[#1C75BC]"
                    >
                      Guidance document
                    </a>
                  </span>
                </div>
              )}
              <div
                className={`${
                  section.className || ""
                } grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
              >
                {section?.fields?.map((data, i) => {
                  return showInput(
                    data,
                    index,
                    i,
                    handleChange,
                    submitStatus,
                    editForm,
                    verifyInput,
                    section
                  );
                })}
              </div>
              {index === 0 ? (
                <AreaOfOperation
                  enableButtons={enableButtons}
                  submitStatus={submitStatus}
                  editForm={editForm}
                  countriesOptions={fieldsData?.[1]?.fields?.[3]?.options || []}
                  operationData={operationData}
                  setOperationData={setOperationData}
                  InitialOperationObj={InitialOperationObj}
                  getCities={getCities}
                  setDisableButton={setDisableButton}
                />
              ) : (
                ""
              )}
            </>
          );
        })}
      </div>
      <div className="form_row my-[24px] relative">
        <CheckboxInput
          className={`flex text-sm ${submitStatus && !editForm && "disable"}`}
          name="consent"
          disabled={submitStatus ? (editForm ? false : true) : false}
          label="I authorize ONDC, on behalf of my organization, to share my KYC information with other Network Participants and I certify that the information provided in this KYC section is correct."
          checked={consentCheck}
          onChange={() => {
            setConsentCheck((prv) => !prv);
            if (disableButton) {
              setDisableButton(false);
            }
          }}
        />
      </div>
      <div className="text-sm font-normal text-colorDarkGrey mb-1 mt-14p">
        {" "}
        <InfoIcon />{" "}
        {`If you click 'Save' you can continue editing fields later.`}
      </div>
      <div className="grid gap-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {!submitStatus ? (
          validateButton() && (
            <SubmitBtn
              type="button"
              name="Save"
              className={`button-outline ${
                validateButton("save") || disableButton || !userAccess
                  ? "disable"
                  : ""
              }`}
              onClickFunc={() => saveForm()}
            />
          )
        ) : editForm ? (
          <SubmitBtn
            type="button"
            name="Cancel"
            className={`button-outline`}
            onClickFunc={() => {
              setFieldsData([]);
              setOperationData([]);
              setTimeout(() => {
                setFieldsData(JSON.parse(JSON.stringify(initialData)));
                setOperationData(
                  JSON.parse(JSON.stringify(initialOperationData))
                );
              }, 0);
              setConsentCheck(basicResponse.consent ? true : false);
              setEditForm(false);
            }}
          />
        ) : (
          ""
        )}
        {(!validateButton() || submitStatus) && (
          <SubmitBtn
            type="button"
            name={submitStatus ? "Update" : "Submit"}
            className={
              (validateButton() ||
                (submitStatus && !editForm) ||
                !userAccess) &&
              "disable"
            }
            onClickFunc={() => submitForm()}
          />
        )}
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading={showHeading}
        />
      )}
    </>
  );
};

export default BasicInfoForm;
