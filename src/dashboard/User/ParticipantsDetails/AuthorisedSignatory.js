import React, { useContext, useEffect, useState } from "react";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import EditIcon from "../../../common/icons/EditIcon";
import InfoIcon from "../../../common/icons/InfoIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import { checkValidation, numberPattern } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { tailwindClass } from "./tailwindClasses";
import { authFieldsJSON, makePayloadFields, showInput } from "./utils";

const AuthririsedSignatory = ({
  getTabData,
  updateOrgName,
  getRoleSpecific,
}) => {
  const permission =
    useContext(PermissionContext)?.accessPermissions?.["manage-profile"];
  const userAccess = +permission?.authorisedSignatory === 1 ? true : false;
  const [fieldsData, setFieldsData] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(false);
  const [editForm, setEditForm] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const [initialData, setInitialData] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [showHeading, setShowHeading] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const data = await apiCallPost(URLS.GET_PROFILE_AUTH_SIGN_DATA, {}, true);
    if (data?.data?.status === "success") {
      const obj = data?.data?.data;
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
      setFieldsData(authFieldsJSON);
    }
  };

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
          } else {
            if (checkValidation(field.validation, field.value)) {
              errorPresent = true;
            }
          }
        }
      });
    });
    return errorPresent;
  };

  const saveForm = async () => {
    const error = validateButton("save");
    if (!error) {
      const formData = makePayloadFields(fieldsData);
      const data = await fileCallPost(
        URLS.SAVE_PROFILE_AUTH_SIGN,
        formData,
        true
      );
      if (data?.data?.status === "success") {
        getTabData(1);
        updateOrgName();
        getData();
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
      const data = await fileCallPost(
        URLS.SUBMIT_PROFILE_AUTH_SIGN,
        formData,
        true
      );
      if (data?.data?.status === "success") {
        getTabData(1);
        updateOrgName();
        getData();
        getRoleSpecific();
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
        setShowHeading(
          submitStatus ? "Updated successfully!" : "Submitted successfully!"
        );
        setEditForm(false);
      }
    }
  };

  return (
    <>
      {fieldsData.map((section, index) => {
        return (
          <div key={index}>
            <div
              className={`flex justify-between ${
                tailwindClass.basicInfoForm_heading
              } ${"text-colorLightBlack"}`}
            >
              {section.title}
              <br />
              {index === 0 && submitStatus && !editForm && (
                <span
                  onClick={() => setEditForm(true)}
                  className={`cursor-pointer ${!userAccess && "disable"}`}
                >
                  <EditIcon />
                </span>
              )}
            </div>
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
      <div className="text-sm font-normal text-colorDarkGrey mb-1 mt-14p">
        <InfoIcon />
        {` If you click 'Save' you can continue editing fields later.`}
      </div>
      <div className="mt-24p grid gap-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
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

export default AuthririsedSignatory;
