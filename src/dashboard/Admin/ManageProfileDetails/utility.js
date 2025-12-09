import moment from "moment";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import { apiCallPost } from "../../../utils/api";
import { INDIAN_COUNTRY_CODE } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

export const getBasicFieldsJSON = async (payload) => {
  const Basic_dropdown_response = await apiCallPost(
    URLS.ADMIN_PROFILE_BASIC_INFO_DROPDOWN,
    payload,
    true
  );
  let data = Basic_dropdown_response.data.data;
  return [
    {
      title: "Organization Details",
      className: "",
      fields: [
        {
          name: "Organization Name",
          type: "text",
          validation: "name",
          key: "organisation_name",
          value: "",
          errorMessage: "Please enter valid Organization Name",
          required: true,
        },
        {
          name: "Website URL",
          type: "text",
          validation: "url",
          key: "website_url",
          value: "",
          errorMessage: "Please enter valid Website URL",
          required: true,
        },
        {
          name: "Year of Incorporation",
          type: "date",
          validation: "text",
          key: "year_of_incorporation",
          value: "",
          errorMessage: "Please enter valid Year of Incorporation",
          required: true,
        },
        {
          name: "Number of Employees",
          type: "dropdown",
          validation: "",
          key: "employee_count_range",
          value: "",
          errorMessage: "Please select valid Number of Employees",
          options: data?.employee_count_ranges || [],
        },
        {
          name: "Turnover of Organization",
          type: "dropdown",
          validation: "",
          key: "turnover",
          value: "",
          errorMessage: "Please select valid Turnover of Organization",
          options: data?.turnover_of_organisation || [],
          required: true,
        },
        {
          name: "Nature of Organization",
          type: "dropdown",
          validation: "",
          key: "nature_of_organisation",
          value: "",
          errorMessage: "Please select valid Nature of Organization",
          options: data?.nature_of_organisation || [],
          required: true,
        },
        {
          name: "Sector of Organization",
          type: "dropdown",
          validation: "",
          key: "sector_of_organisation",
          value: "",
          errorMessage: "Please select valid Sector of Organization",
          options: data?.sector_of_organisation || [],
          required: true,
        },
        {
          name: "Status of product/application",
          type: "dropdown",
          validation: "",
          key: "status_of_product",
          value: "",
          errorMessage: "Please select valid status",
          options: data?.status_of_product || [],
          required: true,
        },
        {
          name: "Domain of Products or Services",
          type: "dropdown",
          validation: "",
          key: "product_category_id",
          value: "",
          multiSelect: true,
          errorMessage: "Please select valid domain",
          options: data?.category_of_products || [],
          required: true,
        },
      ],
    },
    {
      title: "Registered Address",
      className: "",
      fields: [
        {
          name: "Building/Street/Area",
          type: "text",
          validation: "name",
          key: "address",
          value: "",
          errorMessage: "Please enter valid Building/Street/Area",
          required: true,
        },
        {
          name: "Locality/Town",
          type: "text",
          validation: "name",
          key: "town",
          value: "",
          errorMessage: "Please enter valid Locality/Town",
          required: true,
        },
        {
          name: "City/District",
          type: "text",
          validation: "name",
          key: "city",
          value: "",
          errorMessage: "Please enter valid City/District",
          required: true,
        },
        {
          name: "Pin Code",
          type: "text",
          validation: "pincode",
          key: "pin_code",
          value: "",
          errorMessage: "Please enter valid Pin Code",
          required: true,
        },
        {
          name: "State",
          type: "dropdown",
          validation: "",
          key: "state_id",
          value: "",
          errorMessage: "Please select valid State",
          options: [],
          required: true,
        },
        {
          name: "Country",
          type: "dropdown",
          validation: "",
          key: "country_id",
          value: {
            value: INDIAN_COUNTRY_CODE,
            label: "India",
          },
          errorMessage: "Please select valid country",
          options: data?.countries || [],
          required: true,
        },
      ],
    },
    {
      title: "Details of Founder / CEO",
      className: "",
      fields: [
        {
          name: "First Name of Founder/CEO",
          type: "text",
          validation: "name",
          key: "founder_first_name",
          value: "",
          errorMessage: "Please enter valid First Name of Founder/CEO",
          required: false,
        },
        {
          name: "Last Name of Founder/CEO",
          type: "text",
          validation: "name",
          key: "founder_last_name",
          value: "",
          errorMessage: "Please enter valid Last Name of Founder/CEO",
          required: false,
        },
        {
          name: "Email of Founder/CEO",
          type: "text",
          validation: "email",
          key: "founder_email",
          value: "",
          errorMessage: "Please enter valid Email of Founder/CEO",
          required: false,
        },
      ],
    },
    {
      title: "Other Details",
      className: "",
      fields: [
        {
          name: "GST No",
          type: "text",
          validation: "gst",
          key: "gst_number",
          value: "",
          errorMessage: "Please enter valid GST No",
          required: false,
          maxLength: 15,
        },
        {
          name: "PAN",
          type: "text",
          validation: "pan",
          key: "pan_number",
          value: "",
          errorMessage: "Please enter valid PAN Number",
          required: true,

          maxLength: 10,
        },
        {
          name: "DUNS Number",
          type: "text",
          validation: "duns",
          key: "duns_number",
          value: "",
          errorMessage: "Please enter valid Duns number",
          required: false,
          maxLength: 9,
        },
      ],
    },
    {
      title: "",
      className: "upload-cin-section items-end",
      fields: [
        {
          name: "Certificate of Incorporation / Udhyam Registration certificate",
          type: "file",
          validation: "",
          key: "certificate_of_incorporation_document",
          value: "",
          errorMessage: "Please select",
          required: false,
          accept: "application/pdf",
          formatCriteria: "PDF, Max size 20 MB",
          maxSize: 20971520,
          className: "sm:mb-0 mb-[24px]",
          defaultIcon: true,
        },
        {
          name: "CIN / Udhyam Reg No.",
          type: "text",
          validation: "",
          key: "cinid",
          value: "",
          errorMessage: "Please enter valid CIN Id",
          required: false,
          className: "cinNo",
          maxLength: 21,
        },
      ],
    },
  ];
};
const isUpper = ["gst_number", "pan_number"];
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
          title={data?.name}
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
        required={data.required || false}
        imageHandler={(e) => handleChange(e, index, i, data)}
        initialSelectedFile={data.value || []}
        formatCriteria={data.formatCriteria || ""}
        maxSize={data.maxSize || ""}
        className={data.className || ""}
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
      },
      {
        name: "Email Address",
        type: "text",
        validation: "email",
        key: "email",
        value: "",
        errorMessage: "Please enter valid Email Address",
        required: true,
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
        name: "Board Resolution/Power of Attorney Proof/DIN Certificate",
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

export const makePayloadFieldsInJS = (fieldsData) => {
  let payload = {};
  const formDataPayload = new FormData();
  fieldsData.forEach((section) => {
    section.fields.forEach((field) => {
      if (field.type === "dropdown") {
        if (field.multiSelect) {
          if (!field.value?.length) return;
          const value = field?.value?.map((d) => d.value);
          payload[field.key] = value;
        } else {
          if (!field?.value?.value) return;
          payload[field.key] = field.value.value || "";
        }
      } else if (field.type === "date") {
        if (!field?.value) return;
        payload[field.key] = field.value
          ? moment(field.value).format("YYYY")
          : "";
      } else if (field.type === "file") {
        const inputEl = field.value;
        if (!inputEl?.length) return;
        if (inputEl[0].size) {
          formDataPayload.append([field.key], inputEl[0]);
        } else {
          formDataPayload.append([field.key], inputEl[0]?.path);
        }
      } else {
        if (!field?.value) return;
        payload[field.key] = field.value || "";
      }
    });
  });
  return { payload, formDataPayload };
};

export const tabData = [
  { id: 1, name: "Basic Information", uniID: "", selected: true },
  { id: 2, name: "NP Agreement", uniID: "", selected: false },
  {
    id: 3,
    name: "NBBL Integration Details",
    uniID: "NBBLIntegrationDetails",
    selected: false,
  },
  // {
  //   id: 4,
  //   name: "Role Specific Information",
  //   uniID: "RoleSpecific",
  //   selected: false,
  // },
  { id: 5, name: "Business Profile Info", uniID: "", selected: false },
  { id: 6, name: "Network Registry", uniID: "", selected: false },
];
