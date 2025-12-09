import moment from "moment";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";

export const getBasicFieldsJSON = async () => {
  return [
    {
      title: "Add User",
      className: "",
      fields: [
        {
          name: "First Name",
          type: "text",
          validation: "name",
          key: "first_name",
          value: "",
          errorMessage: "Please enter valid First Name",
          required: true,
        },
        {
          name: "Last Name",
          type: "text",
          validation: "url",
          key: "last_name",
          value: "",
          errorMessage: "Please enter valid Last Name",
          required: true,
        },
        {
          name: "Email Address",
          type: "email",
          validation: "text",
          key: "email_address",
          value: "",
          errorMessage: "Please enter valid Email Address",
          required: true,
          disableAfterSubmit: true,
        },
        {
          name: "Mobile Number",
          type: "text",
          validation: "text",
          key: "mobile_number",
          value: "",
          errorMessage: "Please enter valid Mobile Number",
          required: true,
          disableAfterSubmit: true,
        },
      ],
    },
  ];
};
const isUpper = ["gst_number", "cinid", "pan_number"];
export const showInput = (
  data,
  index,
  i,
  handleChange,
  submitStatus,
  editForm
) => {
  const disable = submitStatus
    ? editForm
      ? data.disableAfterSubmit
      : true
    : false;
  if (data.type === "dropdown") {
    return (
      <div className="relative">
        <DropdownInput
          title={data.name}
          value={data.value}
          onChange={(e) => handleChange(e, index, i, data)}
          options={data.options}
          className={`${data.className} ${disable && "disable"}`}
          placeholder={" "}
          validateSelf={data.required || false}
          required={data.required}
          label={data.name}
          isMulti={data.multiSelect || false}
          chips={data.multiSelect || false}
        />
      </div>
    );
  } else if (data.type === "file") {
    return (
      <FileUpload
        accept={data.accept}
        id={data.key}
        label={data.name}
        disable={disable}
        imageHandler={(e) => handleChange(e, index, i, data)}
        initialSelectedFile={data.value || []}
        formatCriteria={data.formatCriteria || ""}
        maxSize={data.maxSize || ""}
      />
    );
  } else if (data.type === "date") {
    return (
      <div className="w-full mb-24p">
        <DateInput
          name={data.name}
          passDateToComponent={(e) => handleChange(e, index, i, data)}
          selectedDate={data.value ? new Date(data.value) : ""}
          classParent=""
          showYearPicker={true}
          dateFormat="yyyy"
          disabled={disable}
          required={data.required}
          maxDate={new Date()}
          minDate={new Date(moment().subtract(200, "years"))}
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
        className={`${isUpper.includes(data?.key) ? "uppercase" : ""} ${
          data.className || ""
        }`}
        onChange={(e) => {
          handleChange(e, index, i, data);
        }}
        errorMessage={data.errorMessage}
        required={data.required}
        disable={disable}
      />
    );
  }
};

export const authFieldsJSON = [
  {
    title: "Authorised Signatory",
    fields: [
      {
        name: "Name of Authorised Signatory",
        type: "text",
        validation: "name",
        key: "name",
        value: "",
        errorMessage: "Please enter valid Name of Authorised Signatory",
        required: true,
        disableAfterSubmit: true,
      },
      {
        name: "Email Address",
        type: "text",
        validation: "email",
        key: "email",
        value: "",
        errorMessage: "Please enter valid Email Address",
        required: true,
        disableAfterSubmit: true,
      },
      {
        name: "Mobile Number",
        type: "text",
        validation: "mobile",
        key: "mobile_number",
        value: "",
        errorMessage: "Please enter valid Mobile Number",
        required: true,
      },
      {
        name: "Designation",
        type: "text",
        validation: "name",
        key: "designation",
        value: "",
        errorMessage: "Please enter valid Designation/Status",
        required: true,
      },
    ],
  },
  {
    title: "",
    fields: [
      {
        name: "Board Resolution/Power of Attorney Proof",
        type: "file",
        validation: "",
        key: "board_resolution_document",
        value: "",
        errorMessage: "Please select",
        required: false,
        accept: "application/pdf",
        formatCriteria: "PDF, Max size 50 MB",
        maxSize: 52428800,
      },
    ],
  },
];

export const tabData = [
  {
    id: 1,
    name: "Add User",
    completed: false,
    selected: false,
    pending: 0,
  },
  // {
  //   id: 2,
  //   name: "Map/ Un-Map User",
  //   completed: false,
  //   selected: false,
  //   pending: 0,
  // },
];

export const makePayloadFields = (fieldsData) => {
  const formData = new FormData();
  fieldsData.forEach((section) => {
    section.fields.forEach((field) => {
      if (field.type === "dropdown") {
        if (field.multiSelect) {
          if (!field.value?.length) return;
          field.value.forEach((d) => {
            formData.append([field.key], d.value);
          });
        } else {
          if (!field?.value?.value) return;
          formData.append([field.key], field.value.value || "");
        }
      } else if (field.type === "date") {
        if (!field?.value) return;
        formData.append(
          [field.key],
          field.value ? moment(field.value).format("YYYY") : ""
        );
      } else if (field.type === "file") {
        const inputEl = field.value;
        if (!inputEl?.length) return;
        if (inputEl[0].size) {
          formData.append([field.key], inputEl[0]);
        } else {
          formData.append([field.key], inputEl[0]?.path);
        }
      } else {
        if (!field?.value) return;
        formData.append([field.key], field.value || "");
      }
    });
  });
  return formData;
};
