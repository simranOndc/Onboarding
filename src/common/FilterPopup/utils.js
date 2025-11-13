import moment from "moment";
import React from "react";
import DateInput from "../FormsFields/DateInput/DateInput";
import DropdownInput from "../FormsFields/DropdownInput";
import NestedDropdownInput from "../FormsFields/NestedDropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";

export const dummy = [
  //TEXT INPUT
  {
    name: "Organization Name",
    type: "text",
    validation: "name",
    key: "organisation_name",
    value: "",
    errorMessage: "Please enter valid Organization Name",
    required: false,
  },

  //TEXT INPUT with validation of url/email etc.
  {
    name: "Website URL",
    type: "text",
    validation: "url",
    key: "website_url",
    value: "",
    errorMessage: "Please enter valid Website URL",
    required: false,
  },

  //DATE INPUT
  {
    name: "date of Incorporation",
    type: "date",
    validation: "text",
    key: "year_of_incorporation",
    value: "",
    payloadFormat: "YYYY-MM-DD",
    errorMessage: "Please enter valid Year of Incorporation",
    required: false,
    // disableAfterSubmit: true,
  },

  //SINGLE DROPDOWN INPUT
  {
    name: "Status of product/application",
    type: "dropdown",
    validation: "",
    key: "status_of_product",
    value: "",
    errorMessage: "Please select valid status",
    options: [
      {
        label: "1",
        value: "1",
      },
    ],
    required: false,
  },

  //MULTI-DROPDOWN INPUT
  {
    name: "Domain of Products or Services",
    type: "dropdown",
    validation: "",
    key: "product_category_id",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid domain",
    options: [
      {
        label: "1",
        value: "1",
      },
      {
        label: "2",
        value: "2",
      },
      {
        label: "4",
        value: "4",
      },
    ],
    required: false,
  },
];

export const renderInputs = (data, index, handleChange) => {
  const disable = false;
  if (data.type === "dropdown") {
    return (
      <div className="relative">
        <DropdownInput
          value={data.value}
          onChange={(e) => handleChange(e, index, data)}
          options={data.options}
          className={`${data.className} ${disable && "disable"}`}
          placeholder={" "}
          validateSelf={data.required || false}
          required={data.required}
          label={data.name}
          isMulti={data.multiSelect || false}
          chips={data.multiSelect || false}
          // closeMenuOnSelect={data.multiSelect ? false : true}
        />
      </div>
    );
  } else if (data.type === "nested-dropdown") {
    return (
      <div className="relative">
        <NestedDropdownInput
          value={data.value}
          onChange={(e) => handleChange(e, index, data)}
          options={data.options}
          className={`${data.className}`}
          disable={disable}
          placeholder={" "}
          validateSelf={data.required || false}
          required={data.required}
          label={data.name}
          errorMessage={data.errorMessage}
        />
      </div>
    );
  } else if (data.type === "date") {
    return (
      <div className="w-full mb-24p">
        <DateInput
          name={data.name}
          passDateToComponent={(e) => handleChange(e, index, data)}
          selectedDate={data.value ? new Date(data.value) : ""}
          classParent=""
          // showYearPicker={true}
          dateFormat="dd/MM/yyyy"
          disabled={disable}
          required={data.required}
          minDate={data.minDate || ""}
          // maxDate={new Date(moment().subtract(200, "years"))}
        />
      </div>
    );
  } else {
    return (
      <TextInput
        label={data.name}
        type={data.type}
        name={data.key}
        validationType={data.required || data.value ? data.validation : ""}
        value={data.value}
        className={`${data.className || ""}`}
        onChange={(e) => {
          handleChange(e, index, data);
        }}
        errorMessage={data.errorMessage}
        required={data.required}
        disable={disable}
      />
    );
  }
};
export const makePayloadFieldsInJS = (fieldsData) => {
  let payload = {};
  let count = 0;
  fieldsData?.map((field) => {
    if (field.type === "dropdown") {
      if (field.multiSelect) {
        if (!field.value?.length) return;
        const value = field?.value?.map((d) => d.value);
        payload[field.key] = value;
        count++;
      } else {
        if (!field?.value?.value) return;
        payload[field.key] = field.value.value || "";
        count++;
      }
    } else if (field.type === "nested-dropdown") {
      if (!field.value?.length) return;
      payload[field.key] = field?.value;
      count++;
    } else if (field.type === "date") {
      if (!field?.value) return;
      payload[field.key] = field.value
        ? moment(field.value).format(field.payloadFormat || "YYYY-MM-DD")
        : "";
      count++;
    } else {
      if (!field?.value) return;
      payload[field.key] = field.value || "";
      count++;
    }
  });
  return { payload, count };
};
