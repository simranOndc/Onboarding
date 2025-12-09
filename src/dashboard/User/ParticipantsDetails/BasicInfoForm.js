import moment from "moment/moment";
import { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { INDIAN_COUNTRY_CODE } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { tailwindClass } from "./tailwindClasses";
import { getBasicFieldsJSON, showInput } from "./utils";

const BasicInfoForm = ({ entityId, orgNameUpdated }) => {
  const [fieldsData, setFieldsData] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(false);
  useEffect(() => {
    getField();
  }, [orgNameUpdated]);

  const getField = async () => {
    const data = await getBasicFieldsJSON();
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

  const updateObjByGetData = (
    field,
    obj,
    statesOptions,
    section,
    citiesOptions
  ) => {
    let apiValue = obj[field.key] || field.value;
    if (section?.addressObj) {
      apiValue = obj?.addresses?.[section.id]?.[field.key];
    } else if (section?.gstObject) {
      apiValue = obj?.gst?.[section.id]?.[field.key];
    }
    let options =
      field.key === "state_id"
        ? statesOptions
        : field.key === "operation_cities"
        ? citiesOptions
        : field.options;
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
    if (field.type === "text") {
      apiValue = apiValue ? apiValue?.trim() : "";
    }
    return {
      ...field,
      value: apiValue,
      options: options,
    };
  };

  const getProfileBasicInfoData = async (fieldJSON) => {
    const data = await apiCallPost(
      URLS.PARTICIPANT_BASIC_INFO_DATA,
      { organisation_id: entityId },
      true
    );
    if (data?.data?.status === "success") {
      const _fieldJSON = JSON.parse(JSON.stringify(fieldJSON));
      const obj = data?.data?.data;
      if (obj?.addresses?.length > 1) {
        let lastAddressIndex = 1;
        const addObj = fieldJSON[lastAddressIndex];
        for (let i = 1; i < obj?.addresses?.length; i++) {
          _fieldJSON.splice(lastAddressIndex + 1, 0, {
            ...addObj,
            mainAddress: false,
            title: `Registered Address ${i + 1}`,
            id: i,
            fields: addObj?.fields?.map((data) => {
              return { ...data, value: "", required: false };
            }),
          });
          lastAddressIndex++;
        }
      }
      if (obj?.gst?.length > 1) {
        let lastGstIndex = _fieldJSON?.findIndex((p) => p.mainGST);
        //adding objects in JSON for multiple GST.
        const gstObj = _fieldJSON[lastGstIndex];
        for (let i = 1; i < obj?.gst?.length; i++) {
          _fieldJSON?.splice(lastGstIndex + 1, 0, {
            ...gstObj,
            mainGST: false,
            title: `GST Details ${i + 1}`,
            id: i,
          });
          lastGstIndex++;
        }
      }

      if (obj.is_submitted) {
        setSubmitStatus(true);
      }
      let statesOptions = [];
      statesOptions = await getStates(obj?.addresses[0]?.country_id);
      let stateOption2 = [];
      if (obj?.addresses?.length > 1) {
        stateOption2 = await getStates(obj?.addresses[1]?.country_id);
      }
      let citiesOptions = [];
      if (obj?.operation_states?.length) {
        citiesOptions = await getCities(obj.operation_states);
      }
      const updatedField = _fieldJSON?.map((section) => {
        return {
          ...section,
          address_id: section.addressObj
            ? obj?.addresses?.[section.id]?.address_id
            : "",
          fields: (section?.fields || [])?.map((field) => {
            const updatedObj = updateObjByGetData(
              field,
              obj,
              section.id === 1 ? stateOption2 : statesOptions,
              section,
              citiesOptions
            );
            return updatedObj;
          }),
        };
      });
      setFieldsData([]);
      setTimeout(() => {
        setFieldsData(updatedField);
      }, 0);
    } else {
      setFieldsData(fieldJSON);
    }
  };

  return (
    <div className="min-h-[500px]">
      {(fieldsData || [])?.map((section, index) => {
        const classHead = section?.normalHeading
          ? "flex justify-between mb-22p text-sm font-normal text-colorDarkGrey"
          : `flex justify-between ${tailwindClass.basicInfoForm_heading} ${
              section?.title?.includes("Registered") ||
              section?.title?.includes("GST")
                ? "text-sm text-colorGrey"
                : "text-colorLightBlack"
            }`;
        return (
          <>
            <div className={classHead}>{section.title}</div>
            <div
              className={`${
                section.className || ""
              } grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
            >
              {section?.fields?.map((data, i) => {
                return showInput(data, index, i, "", submitStatus, false);
              })}
            </div>
          </>
        );
      })}
    </div>
  );
};

export default BasicInfoForm;
