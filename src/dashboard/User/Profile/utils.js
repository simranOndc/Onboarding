import moment from "moment";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import NestedDropdownInput from "../../../common/FormsFields/NestedDropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import { apiCallPost } from "../../../utils/api";
import { INDIAN_COUNTRY_CODE } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

export const getBasicFieldsJSON = async () => {
  const Basic_dropdown_response = await apiCallPost(
    URLS.GET_PROFILE_BASIC_INFO_DROPDOWN,
    {},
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
          name: "Legal Entity Name",
          type: "text",
          validation: "name",
          key: "entity_name",
          value: "",
          errorMessage: "Please enter valid Name",
          required: false,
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
          required: false,
        },
        {
          name: "Nature of Organization",
          type: "dropdown",
          validation: "",
          key: "nature_of_organisation",
          value: "",
          errorMessage: "Please select valid Nature of Organization",
          options: data?.nature_of_organisation || [],
          required: false,
        },
        {
          name: "Sector of Organization",
          type: "dropdown",
          validation: "",
          key: "sector_of_organisation",
          value: "",
          errorMessage: "Please select valid Sector of Organization",
          options: data?.sector_of_organisation || [],
          required: false,
        },
        {
          name: "Status of product/application",
          type: "dropdown",
          validation: "",
          key: "status_of_product",
          value: "",
          errorMessage: "Please select valid status",
          options: data?.status_of_product || [],
          required: false,
        },
        {
          name: "Domain of Products or Services",
          type: "dropdown",
          validation: "",
          key: "product_category_id",
          className: "sm:col-span-2 xl:col-span-3",
          value: "",
          multiSelect: true,
          errorMessage: "Please select valid domain",
          options: data?.category_of_products?.length
            ? data?.category_of_products
            : [],
          required: true,
          nested: true,
        },
      ],
    },
    {
      title: "Registered Address 1",
      id: 0,
      mainAddress: true,
      addressObj: true,
      address_id: "",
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
          name: "Pin Code",
          type: "text",
          validation: "pincode",
          key: "pin_code",
          value: "",
          errorMessage: "Please enter valid Pin Code",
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
      title: "KYC Details",
      id: "kyc-section",
      className: "",
      tooltip:
        "Kindly provide the valid PAN Id and name as per PAN Id before initiating PAN Verification.",
      fields: [
        {
          name: "PAN",
          type: "text",
          validation: "pan",
          key: "pan_number",
          value: "",
          errorMessage: "Please enter valid PAN Number",
          required: true,
          maxLength: 10,
          showVerifyBtn: true,
          verified: false,
        },
        {
          name: "Name as per PAN",
          type: "text",
          validation: "name",
          key: "pan_name",
          value: "",
          errorMessage: "Please enter valid Name",
          required: false,
        },
      ],
    },
    {
      title: "GST Details",
      className: "",
      mainGST: true,
      gstObject: true,
      id: 0,
      tooltip:
        "Kindly provide the valid GSTIN and GSTIN Registered Name before initiating GST Verification.",
      fields: [
        {
          name: "GSTIN-1",
          type: "text",
          validation: "gst",
          key: "gst_number",
          value: "",
          errorMessage: "Please enter valid GST No",
          required: false,
          maxLength: 15,
          showVerifyBtn: true,
          verified: false,
        },
        {
          name: "Name as per GSTIN",
          type: "text",
          validation: "name",
          key: "gst_name",
          value: "",
          errorMessage: "Please enter valid Name",
          required: false,
        },
        {
          name: "Verified GSTIN Address",
          type: "text",
          validation: "name",
          key: "gst_address",
          value: "",
          errorMessage: "Please enter valid address",
          required: false,
          className: "sm:col-span-2 xl:col-span-3",
          maxLength: 500,
        },
      ],
    },
    {
      title: "Certificate of Incorporation",
      className: "upload-cin-section items-end",
      normalHeading: true,
      fields: [
        {
          name: "CIN Id",
          type: "text",
          validation: "cin",
          key: "cinid",
          value: "",
          errorMessage: "Please enter valid CIN Id",
          required: false,
          className: "cinNo",
          maxLength: 21,
        },
        {
          name: "CIN Id",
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
          showHeading: false,
        },
      ],
    },
    {
      title: "Udhyam Number",
      className: "upload-cin-section items-end",
      normalHeading: true,
      fields: [
        {
          name: "UDHYAM Reg Number",
          type: "text",
          validation: "udhyam",
          key: "udhyam_number",
          value: "",
          errorMessage: "Please enter valid UDHYAM number",
          required: false,
          className: "cinNo",
        },
        {
          name: "Udhyam File",
          type: "file",
          validation: "",
          key: "udhyam_registration_document",
          value: "",
          errorMessage: "Please select",
          required: false,
          accept: "application/pdf",
          formatCriteria: "PDF, Max size 20 MB",
          maxSize: 20971520,
          className: "sm:mb-0 mb-[24px]",
          defaultIcon: true,
          showHeading: false,
        },
      ],
    },
    {
      title: "DUNS Number",
      className: "upload-cin-section items-end",
      normalHeading: true,
      fields: [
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
      title: "Documents required for KYC of Participant",
      className: "upload-cin-section items-end",
      normalHeading: false,
      guidance_tooltip: true,
      fields: [
        {
          name: "",
          type: "file",
          validation: "",
          key: "kyc_attachment_1",
          value: "",
          errorMessage: "Please select",
          required: false,
          accept: "application/pdf",
          formatCriteria: "PDF, Max size 20 MB",
          maxSize: 20971520,
          className: "sm:mb-0 mb-[24px]",
          defaultIcon: true,
          showHeading: true,
          showOnlyLabel: true,
        },
        // {
        //   name: "KYC Attachment 2",
        //   type: "file",
        //   validation: "",
        //   key: "kyc_attachment_2",
        //   value: "",
        //   errorMessage: "Please select",
        //   required: false,
        //   accept: "application/pdf",
        //   formatCriteria: "PDF, Max size 20 MB",
        //   maxSize: 20971520,
        //   className: "sm:mb-0 mb-[24px]",
        //   defaultIcon: true,
        //   showHeading: true,
        //   showOnlyLabel: true,
        // },
      ],
    },
  ];
};

export const TIN_NUMBER_OBJ = {
  name: "TIN",
  type: "text",
  validation: "alphaWithSpace",
  key: "tin_number",
  value: "",
  errorMessage: "Please enter valid TIN Number",
  required: true,
  maxLength: 50,
  verified: false,
};
const isUpper = ["gst_number", "pan_number"];
export const showInput = (
  data,
  index,
  i,
  handleChange,
  submitStatus,
  editForm,
  verifyInput = () => {},
  section
) => {
  const fields = section?.fields;
  const disable =
    data.disable ||
    (submitStatus ? (editForm ? data.disableAfterSubmit : true) : false);
  if (data.type === "dropdown") {
    return data.nested ? (
      <NestedDropdownInput
        value={data.value}
        onChange={(e) => handleChange(e, index, i, data)}
        options={data.options}
        className={`${data.className}`}
        placeholder={" "}
        validateSelf={data.required || false}
        required={data.required}
        label={data.name}
        errorMessage={data.errorMessage}
        disable={disable}
      />
    ) : (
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
        required={data.required || false}
        imageHandler={(e) => handleChange(e, index, i, data)}
        initialSelectedFile={data.value || []}
        formatCriteria={data.formatCriteria || ""}
        maxSize={data.maxSize || ""}
        className={data.className || ""}
        showHeading={data.showHeading}
        showOnlyLabel={data.showOnlyLabel}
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
  } else if (data.type === "checkbox") {
    return (
      <div className="mt-10p mb-20p">
        <CheckboxInput
          className={`flex text-base text-colorDarkGrey font-bold ${
            disable && "disable"
          }`}
          name={data?.name}
          label={data?.name}
          onChange={(e) => {
            handleChange(e, index, i, data);
          }}
          checked={data?.value}
        />
      </div>
    );
  } else {
    let disableVerify = disable;
    if (data.key === "pan_number" && !disableVerify) {
      disableVerify = fields[1].value ? false : true;
    }
    if (data.key === "gst_number" && !disableVerify) {
      disableVerify = fields[1].value ? false : true;
    }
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
        maxLength={data.maxLength}
        showVerifyBtn={data?.value && data?.showVerifyBtn}
        disableVerify={disableVerify}
        verified={data?.verified}
        verifySubmit={() => verifyInput(data, section, index, i)}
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
        name: "Board Resolution/Power of Attorney Proof",
        type: "file",
        validation: "",
        key: "board_resolution_document",
        value: "",
        errorMessage: "Please select",
        required: false,
        accept: "application/pdf/docx",
        formatCriteria: "Format : PDF/Docx & Max size 5 MB",
        maxSize: 5242880,
      },
    ],
  },
];

export const tabData = [
  {
    id: 1,
    name: "Basic Information",
    completed: false,
    selected: true,
    pending: 0,
  },
  {
    id: 2,
    name: "Authorised Signatory",
    completed: false,
    selected: false,
    pending: 0,
  },
  {
    id: 3,
    name: "Role Specific Information",
    completed: false,
    selected: false,
    pending: 0,
  },
  {
    id: 4,
    name: "Other Details",
    completed: false,
    selected: false,
    pending: 0,
    disable: false,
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
      } else if (field.type == "checkbox") {
        formData.append([field.key], field.value || 0);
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
  const addressArr = [];
  const gstArr = [];
  fieldsData.forEach((section) => {
    const obj = {};
    section.fields.forEach((field) => {
      let fieldValue;
      if (field.type === "dropdown") {
        if (field.multiSelect) {
          if (!field.value?.length) return;
          const value = field.nested
            ? field?.value
            : field?.value?.map((d) => d.value);
          fieldValue = value;
        } else {
          if (!field?.value?.value) return;
          fieldValue = field.value.value || "";
        }
      } else if (field.type === "date") {
        if (!field?.value) return;
        fieldValue = field.value ? moment(field.value).format("YYYY") : "";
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
        fieldValue = field.value || "";
      }
      if (section.addressObj || section.gstObject) {
        obj[field.key] = fieldValue;
      } else {
        payload[field.key] = fieldValue;
      }
      if (section.gstObject && field.key === "gst_number") {
        obj.gst_verified = field.verified;
      }
      //adding pan_number in file upload (formData)
      if (field.key === "pan_number" || field.key === "pan_name") {
        formDataPayload.append([field.key], field.value || "");
      }
    });
    if (obj?.city) {
      addressArr.push(
        section.address_id ? { ...obj, address_id: section.address_id } : obj
      );
    }
    if (obj?.gst_number) {
      gstArr.push(obj);
    }
  });
  if (addressArr.length) {
    payload.address = addressArr;
  }
  if (gstArr.length) {
    payload.gst = gstArr;
  }
  return { payload, formDataPayload };
};

export const authTabData = [
  {
    id: 1,
    name: "Authorised Signatory 1",
    key: "Authorised Signatory 1",
    selected: false,
  },
  {
    id: 2,
    name: "Authorised Signatory 2",
    key: "Authorised Signatory 2",
    selected: true,
  },
];
