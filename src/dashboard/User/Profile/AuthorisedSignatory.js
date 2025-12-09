import { useContext, useEffect, useState } from "react";
import swal from "sweetalert";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import AttachmentIcon from "../../../common/icons/AttachmentIcon";
import DownloadIcons from "../../../common/icons/DownloadIcons";
import EditIcon from "../../../common/icons/EditIcon";
import InfoIcon from "../../../common/icons/InfoIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import {
  checkValidation,
  MANAGE_PROFILE,
  numberPattern,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { tailwindClass } from "./tailwindClasses";
import { authFieldsJSON, makePayloadFields, showInput } from "./utils";
import CommonPopup from "../../../common/popup";
import RadioboxInput from "../../../common/FormsFields/RadioboxInput/RadioboxInput";

const AuthririsedSignatory = ({
  getTabData,
  updateOrgName,
  getRoleSpecific,
  existingData,
  title,
  getAuthSignData,
  templateDetails,
}) => {
  const permission =
    useContext(PermissionContext)?.accessPermissions?.[MANAGE_PROFILE];
  const userAccess = +permission?.authorisedSignatory === 1 ? true : false;
  const esigned_response =
    existingData?.authorisedSignatorySigner?.esigned_response
      ?.signing_parties[0];
  const [fieldsData, setFieldsData] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(false);
  const [editForm, setEditForm] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const [initialData, setInitialData] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [showHeading, setShowHeading] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [esignClicked, setEsignClicked] = useState(false);
  const [isESign, setIsESign] = useState(false);
  const [signType, setSignType] = useState("");

  useEffect(() => {
    if (existingData) {
      const obj = existingData;
      if (obj.is_submitted) {
        setSubmitStatus(true);
      }
      const updatedField = authFieldsJSON.map((section) => {
        return {
          ...section,
          fields: section.fields.map((field) => {
            let apiValue =
              obj[field.key] || obj?.addresses?.[field.key] || field.value;
            let value;
            if (field.type === "dropdown") {
              value = field?.options?.find((d) => d.value === apiValue);
            } else {
              value = apiValue;
            }
            if (field.key === "board_resolution_document") {
              if (!obj.board_resolution_document_url) {
                value = [];
              }
            }
            return { ...field, value: value };
          }),
        };
      });
      setFieldsData([]);
      setTimeout(() => {
        setInitialData(updatedField);
        setFieldsData(updatedField);
      }, 0);
    } else {
      setSubmitStatus(false);
      setFieldsData(authFieldsJSON);
    }
  }, [existingData]);

  const handleChange = (e, parentIndex, selectedInputIndex, data) => {
    const value = e.target ? e.target.value : e;
    const _fields = JSON.parse(JSON.stringify(fieldsData));
    const selectedObj = _fields[parentIndex].fields[selectedInputIndex];
    if (
      data?.key === "mobile_number" &&
      (!numberPattern.test(value) || value.length > 10)
    )
      return;
    selectedObj.value = value;
    setDisableButton(false);
    setFieldsData(_fields);
  };

  const validateButton = (save) => {
    let errorPresent = false;
    fieldsData.forEach((section) => {
      section.fields.forEach((field) => {
        if (
          save ? field.required && field.value : field.required || field.value
        ) {
          if (field.type === "file" && !save) {
            if (!field?.value?.length && field.required) {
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

  const handleEsign = async (type = signType) => {
    setIsESign(true);
    let listSequenceNumber = await submitForm();

    let payload = {
      name: fieldsData[0].fields[0].value,
      email: fieldsData[0].fields[1].value,
      template_id: templateDetails?.id,
      list_sequence_number: listSequenceNumber,
      sign_type: type,
    };

    const res = await apiCallPost(URLS.CREATE_E_SIGN, payload, true);
    if (res?.data?.status == "success") {
      setEsignClicked(true);
      window.open(res?.data?.data?.signUrl, "_blank");
      getAuthSignData();
    }
  };

  const handleRegenerateEsign = async (type = signType) => {
    let payload = {
      email: existingData?.email,
      name: existingData?.name,
      document_id: existingData?.authorisedSignatorySigner?.document_id,
      sign_type: type,
    };

    const res = await apiCallPost(URLS.REGENERATE_E_SIGN, payload, true);
    if (res?.data?.status == "success") {
      if (res?.data?.data?.is_esigned) {
        return regeneratePopup(res?.data?.data);
      } else {
        window.open(res?.data?.data?.signUrl);
      }
      getAuthSignData();
    }
  };

  const regeneratePopup = async (data) => {
    return swal({
      text: `E-Sign verification response is awaited and will be updated within 60 minutes. To update the response now, click below`,
      buttons: {
        yes: {
          text: "Refresh Now",
          value: true,
        },
        closeModal: true,
      },
    }).then(async (status) => {
      if (status === true) {
        const payload = {
          docId: data?.docId,
          esignData: data?.esignData,
        };
        const response = await apiCallPost(URLS.SYNC_ESIGN_DOC, payload, true);
        if (response?.data?.status == "success") {
          await getAuthSignData();
          setIsSuccess(true);
          setShowMsg(response?.data?.data);
          setShowHeading("Success!");
        }
      }
    });
  };

  const saveForm = async () => {
    const error = validateButton("save");
    if (!error) {
      const formData = makePayloadFields(fieldsData);
      existingData?.list_sequence_number &&
        formData.append(
          "list_sequence_number",
          existingData?.list_sequence_number
        );
      const data = await fileCallPost(
        URLS.SAVE_PROFILE_AUTH_SIGN,
        formData,
        true
      );
      if (data?.data?.status === "success") {
        getTabData(1);
        updateOrgName();
        getAuthSignData();
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
        setShowHeading("Saved successfully!");
        setDisableButton(true);
      }
    }
  };

  const submitForm = async () => {
    const error = validateButton();
    if (!error) {
      const formData = makePayloadFields(fieldsData);
      existingData?.list_sequence_number &&
        formData.append(
          "list_sequence_number",
          existingData?.list_sequence_number
        );
      const data = await fileCallPost(
        URLS.SUBMIT_PROFILE_AUTH_SIGN,
        formData,
        true
      );
      if (data?.data?.status === "success") {
        getTabData(1);
        updateOrgName();
        getAuthSignData();
        getRoleSpecific();
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
        setShowHeading(
          submitStatus ? "Updated successfully!" : "Submitted successfully!"
        );
        setEditForm(false);
        return data?.data?.data?.list_sequence_number;
      }
    }
  };

  const handleChangeRad = (event) => setSignType(event.target.value);

  const onSubmitEsign = () => {
    let isChecked =
      existingData?.authorisedSignatorySigner?.document_id &&
      new Date(
        existingData?.authorisedSignatorySigner?.sign_request_expires
      ).getTime() > new Date().getTime();

    isChecked && !existingData?.template_changed
      ? handleRegenerateEsign(signType)
      : handleEsign(signType);
    setSignType("");
    setIsESign(false);
  };

  return (
    <>
      <div className="border border-solid border-colorLightGrey shadow-grey bg-colorWhite rounded-[4px] p-12p lg:p-20p ">
        {fieldsData.map((section, index) => {
          return (
            <div key={"field" + index}>
              {index === 0 && (
                <div
                  className={`flex justify-between ${
                    tailwindClass.basicInfoForm_heading
                  } ${"text-colorGrey"}`}
                >
                  {title}
                  <br />
                  {!existingData?.authorisedSignatorySigner?.is_esigned &&
                    !existingData?.template_changed &&
                    submitStatus &&
                    !editForm && (
                      <span
                        onClick={() => setEditForm(true)}
                        className={`cursor-pointer ${!userAccess && "disable"}`}
                      >
                        <EditIcon />
                      </span>
                    )}
                </div>
              )}
              <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {section?.fields?.map((data, i) => {
                  return showInput(
                    data,
                    index,
                    i,
                    handleChange,
                    submitStatus,
                    editForm
                  );
                })}
              </div>
            </div>
          );
        })}
        {/* Esign NP agreement row  */}

        {(!existingData?.authorisedSignatorySigner?.is_esigned ||
          existingData?.template_changed) && (
          <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 mt-24p">
            <div className="ondc-fileupload">
              <div className="text-sm font-bold mb-[6px] uploadLabel">
                NP Agreement
              </div>
              <div className="flex flex-wrap flex-col gap-[8px]">
                <div className=" ondc-fileupload-file rounded-[4px] border border-colorLightBlue/[0.7] border-dashed w-full">
                  <div className="py-[6px] pl-[10px] pr-[50px] flex items-center relative min-h-[42px]">
                    <AttachmentIcon />
                    <div
                      className="ml-6p text-xs font-bold text-colorLightBlack text-ellipsis overflow-hidden whitespace-nowrap"
                      title={"NP-Agreement.pdf"}
                    >
                      NP-Agreement.pdf
                    </div>
                    <a
                      href={templateDetails?.link}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute top-[50%] right-[10px] mt-[-12px] z-10 cursor-pointer"
                    >
                      <DownloadIcons />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* {esignClicked ||
            (existingData?.authorisedSignatorySigner?.document_id &&
              new Date(
                existingData?.authorisedSignatorySigner?.sign_request_expires
              ).getTime() > new Date().getTime()) ? (
              <SubmitBtn
                type="button"
                name="E-sign NP Agreement"
                className={`regenEsign button-outline mt-26p w-auto ${
                  !!validateButton() && "disable"
                }`}
                onClickFunc={() => setIsESign(true)}
              />
            ) : ( */}
            <SubmitBtn
              type="button"
              name="E-Sign NP Agreement"
              className={`${
                esignClicked && "regenEsign"
              } button-outline mt-26p w-auto ${
                !!validateButton() && "disable"
              }`}
              onClickFunc={() => setIsESign(true)}
            />

            {/* )} */}
          </div>
        )}

        {existingData?.authorisedSignatorySigner?.is_esigned && (
          <div className="flex flex-wrap items-center justify-between bg-lime-700/[10%] gap-[8px] mt-24p rounded-[8px] px-12p py-8p">
            <div className="grow ">
              <AttachmentIcon />
              <span
                className="ml-6p text-sm font-bold text-green-700 text-ellipsis overflow-hidden whitespace-nowrap"
                title={"E-Signed NP Agreement"}
              >
                E-Signed NP Agreement
              </span>
            </div>

            <span className="text-colorDarkGrey text-xs sm:text-sm grow">
              Signed by:{" "}
              {esigned_response?.pki_signature_details?.name
                ? esigned_response?.pki_signature_details?.name
                : esigned_response?.identifier}
              , at{" "}
              {new Date(
                existingData?.authorisedSignatorySigner?.esigned_response?.signing_parties[0]?.updated_at
              ).toLocaleString("en-IN", {
                timeStyle: "short",
                hour12: false,
                dateStyle: "short",
              })}
            </span>

            <a
              href={
                existingData?.authorisedSignatorySigner?.esigned_document_url
              }
              target="_blank"
              rel="noreferrer"
              className="grow text-right"
            >
              <DownloadIcons />
            </a>
          </div>
        )}
      </div>

      {!existingData?.authorisedSignatorySigner?.is_esigned && (
        <>
          <div className="text-sm font-normal text-colorDarkGrey mt-30p">
            {" "}
            <InfoIcon />
            {` If you click 'Save', you can continue editing fields later.`}
          </div>
          <div className="mt-12p grid gap-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {!submitStatus ? (
              validateButton() && (
                <SubmitBtn
                  type="button"
                  name="Save"
                  className={`button-outline ${
                    disableButton || !userAccess ? "disable" : ""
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
                  setTimeout(() => {
                    setFieldsData(initialData);
                  }, 0);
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
        </>
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading={showHeading}
        />
      )}
      {isESign && (
        <CommonPopup
          title={"E-sign NP Agreement"}
          setShowInfo={setIsESign}
          descriptionClass="justify-center flex"
          className="!w-[720px]"
          submitBtn={false}
          btnOne={"Continue"}
          callbackFn={() => setSignType("")}
        >
          <div className="flex flex-col w-full justify-between gap-24p">
            <div className="flex justify-between">
              <div
                className={`${
                  signType == "aadhaar"
                    ? "border-[#00AEEF] text-[#00AEEF] bg-[#00AEEF]/10"
                    : "bg-white border-colorGrey/20"
                } border text-[14px] leading-20p rounded-[8px] py-10p px-12p w-[49%] text-left font-bold`}
              >
                <RadioboxInput
                  name="aadhar_otp"
                  checked={signType == "aadhaar" ? true : false}
                  value="aadhaar"
                  label="Aadhar OTP"
                  id="aadhar_otp"
                  isHTML={true}
                  onChange={handleChangeRad}
                />
              </div>
              <div
                className={`${
                  signType == "electronic"
                    ? "border-[#00AEEF] text-[#00AEEF] bg-[#00AEEF]/10"
                    : "bg-white border-colorGrey/20"
                } border text-[14px] leading-20p rounded-[8px] py-10p px-12p w-[49%] text-left font-bold`}
              >
                <RadioboxInput
                  name="email_signing"
                  checked={signType == "electronic" ? true : false}
                  value="electronic"
                  label="Email Signing"
                  id="email_signing"
                  isHTML={true}
                  onChange={handleChangeRad}
                />
              </div>
            </div>
            <div className="w-full flex items-center justify-center mb-0.8">
              <SubmitBtn
                type="button"
                name="Continue"
                className={`!w-[284px] h-[44px] ${!signType ? "disable" : ""}`}
                onClickFunc={onSubmitEsign}
              />
            </div>
          </div>
        </CommonPopup>
      )}
    </>
  );
};

export default AuthririsedSignatory;
