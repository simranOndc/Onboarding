import { apiCallPost } from "../../../utils/api";
import {
  AGAINST_ME,
  ALL_ISSUES,
  BY_ME,
  DIRECT_CUSTOMER_ISSUES,
  KEY_AGAINST_ME,
  KEY_ALL_ISSUES,
  KEY_BY_ME,
  KEY_DIRECT_CUSTOMER_ISSUES,
  KEY_ONDC_ISSUES,
  KEY_OTHER_CHANNEL,
  KEY_PARTICIPANT_ISSUES,
  ONDC_ISSUES,
  OTHER_CHANNEL,
  PARTICIPANT_ISSUES,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { tailwindClasess } from "./tailwindClasess";

export const issuesType = [
  {
    id: KEY_ALL_ISSUES,
    name: ALL_ISSUES,
    key: 5,
    selected: true,
    keyId: 5,
  },
  {
    id: KEY_ONDC_ISSUES,
    name: ONDC_ISSUES,
    key: 3,
    selected: false,
    keyId: 3,
  },
  {
    id: KEY_PARTICIPANT_ISSUES,
    name: PARTICIPANT_ISSUES,
    key: 2,
    selected: false,
    keyId: 2,
  },
  {
    id: KEY_DIRECT_CUSTOMER_ISSUES,
    name: DIRECT_CUSTOMER_ISSUES,
    key: 1,
    selected: false,
    keyId: 1,
  },
  {
    id: KEY_OTHER_CHANNEL,
    name: OTHER_CHANNEL,
    key: 4,
    selected: false,
    keyId: 4,
  },
];

export const raisedType = [
  {
    id: 1,
    name: AGAINST_ME,
    key: KEY_AGAINST_ME,
    selected: false,
  },
  {
    id: 2,
    name: BY_ME,
    key: KEY_BY_ME,
    selected: false,
  },
];

export const inputsJSONAdmin = [
  {
    name: "Issue Category",
    type: "dropdown",
    validation: "",
    key: "issueTypeCategory",
    fetchKey: "issueTypeCategory",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.ADMIN_FILTER_META,
    dependant: true,
    dependantKeys: ["issueTypeSubCategory"],
  },
  {
    name: "Issue Sub-Category",
    type: "dropdown",
    validation: "",
    key: "issueTypeSubCategory",
    fetchKey: "issueTypeSubCategory",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "Raised By Org",
    type: "async-dropdown",
    validation: "",
    key: "raisedBy",
    fetchKey: "raisedBy",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.ADMIN_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedbydomain", "raisedbyrole"],
  },
  {
    name: "Raised by Domain",
    type: "async-dropdown",
    validation: "",
    key: "raisedbydomain",
    fetchKey: "raisedbydomain",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedbydomain",
    apiEndpoint: URLS?.ADMIN_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedbyrole"],
  },
  {
    name: "Raised by Role",
    type: "async-dropdown",
    validation: "",
    key: "raisedbyrole",
    fetchKey: "raisedbyrole",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedbyrole",
  },
  {
    name: "Raised For Config",
    type: "async-dropdown",
    validation: "",
    key: "raisedFor",
    fetchKey: "raisedFor",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    className: "hidden",
  },
  {
    name: "Raised For Org",
    type: "async-dropdown",
    validation: "",
    key: "raisedFor",
    fetchKey: "raisedFor",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.ADMIN_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedfordomain", "raisedforrole"],
  },
  {
    name: "Raised For Domain",
    type: "async-dropdown",
    validation: "",
    key: "raisedfordomain",
    fetchKey: "raisedfordomain",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedfordomain",
    apiEndpoint: URLS?.ADMIN_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedforrole"],
  },
  {
    name: "Raised For Role",
    type: "async-dropdown",
    validation: "",
    key: "raisedforrole",
    fetchKey: "raisedforrole",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedforrole",
  },
  {
    name: "SLA Status",
    type: "dropdown",
    validation: "",
    key: "slaStatus",
    fetchKey: "slaStatus",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "Assigned To",
    type: "async-dropdown",
    validation: "",
    key: "assignedTo",
    fetchKey: "assignedTo",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "Status",
    type: "dropdown",
    validation: "",
    key: "status",
    fetchKey: "status",
    value: "",
    multiSelect: false,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.ADMIN_FILTER_META,
    dependant: true,
    dependantKeys: ["state"],
  },
  {
    name: "State",
    type: "dropdown",
    validation: "",
    key: "state",
    fetchKey: "state",
    value: "",
    multiSelect: false,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "Tags",
    type: "tags",
    validation: "",
    key: "tags",
    fetchKey: "tags",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },

  {
    name: "Show Mentioned Issues",
    type: "dropdown",
    validation: "",
    key: "isMentioned",
    fetchKey: "isMentioned",
    multiSelect: false,
    value: "",
    errorMessage: "",
    options: [
      { label: "Yes", value: "1" },
      { label: "No", value: "0" },
    ],
    required: false,
  },
  {
    name: "From Date",
    type: "date",
    validation: "text",
    key: "expected_resolution_from_date",
    fetchKey: "from_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    setMinDateOfKey: "expected_resolution_to_date",
  },
  {
    name: "To Date",
    type: "date",
    validation: "text",
    key: "expected_resolution_to_date",
    fetchKey: "to_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    minDate: "",
  },
  {
    name: "From Date",
    type: "date",
    validation: "text",
    key: "raised_on_from_date",
    fetchKey: "from_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    setMinDateOfKey: "raised_on_to_date",
  },
  {
    name: "To Date",
    type: "date",
    validation: "text",
    key: "raised_on_to_date",
    fetchKey: "to_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    minDate: "",
  },
  {
    name: "From Date",
    type: "date",
    validation: "text",
    key: "updated_on_from_date",
    fetchKey: "from_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    setMinDateOfKey: "updated_on_to_date",
  },
  {
    name: "To Date",
    type: "date",
    validation: "text",
    key: "updated_on_to_date",
    fetchKey: "to_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    minDate: "",
  },
];

export const inputsJSON = [
  {
    name: "Issue Category",
    type: "dropdown",
    validation: "",
    key: "issueTypeCategory",
    fetchKey: "issueTypeCategory",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.NP_FILTER_META,
    dependant: true,
    dependantKeys: ["issueTypeSubCategory"],
  },
  {
    name: "Issue Sub-Category",
    type: "dropdown",
    validation: "",
    key: "issueTypeSubCategory",
    fetchKey: "issueTypeSubCategory",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "Raised By Org",
    type: "async-dropdown",
    validation: "",
    key: "raisedBy",
    fetchKey: "raisedBy",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.NP_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedbydomain", "raisedbyrole"],
  },
  {
    name: "Raised By Domain",
    type: "async-dropdown",
    validation: "",
    key: "raisedbydomain",
    fetchKey: "raisedbydomain",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedbydomain",
    apiEndpoint: URLS?.NP_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedbyrole"],
  },
  {
    name: "Raised By Role",
    type: "async-dropdown",
    validation: "",
    key: "raisedbyrole",
    fetchKey: "raisedbyrole",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedbyrole",
  },
  {
    name: "Raised For Org",
    type: "async-dropdown",
    validation: "",
    key: "raisedFor",
    fetchKey: "raisedFor",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.NP_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedfordomain", "raisedforrole"],
  },
  {
    name: "Raised For Domain",
    type: "async-dropdown",
    validation: "",
    key: "raisedfordomain",
    fetchKey: "raisedfordomain",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedfordomain",
    apiEndpoint: URLS?.NP_FILTER_META,
    dependant: true,
    dependantKeys: ["raisedforrole"],
  },
  {
    name: "Raised For Role",
    type: "async-dropdown",
    validation: "",
    key: "raisedforrole",
    fetchKey: "raisedforrole",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    searchKey: "raisedforrole",
  },
  {
    name: "Assigned To",
    type: "async-dropdown",
    validation: "",
    key: "assignedTo",
    fetchKey: "assignedTo",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "Status",
    type: "dropdown",
    validation: "",
    key: "status",
    fetchKey: "status",
    value: "",
    multiSelect: false,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
    apiEndpoint: URLS?.NP_FILTER_META,
    dependant: true,
    dependantKeys: ["state"],
  },
  {
    name: "State",
    type: "dropdown",
    validation: "",
    key: "state",
    fetchKey: "state",
    value: "",
    multiSelect: false,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },
  {
    name: "SLA Status",
    type: "dropdown",
    validation: "",
    key: "slaStatus",
    fetchKey: "slaStatus",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid role",
    options: [],
    required: false,
  },

  {
    name: "Show Mentioned Issues",
    type: "dropdown",
    validation: "",
    key: "isMentioned",
    fetchKey: "isMentioned",
    multiSelect: false,
    value: "",
    errorMessage: "",
    options: [
      { label: "Yes", value: "1" },
      { label: "No", value: "0" },
    ],
    required: false,
  },
  {
    name: "From Date",
    type: "date",
    validation: "text",
    key: "expected_resolution_from_date",
    fetchKey: "from_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    setMinDateOfKey: "expected_resolution_to_date",
  },
  {
    name: "To Date",
    type: "date",
    validation: "text",
    key: "expected_resolution_to_date",
    fetchKey: "to_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    minDate: "",
  },
  {
    name: "From Date",
    type: "date",
    validation: "text",
    key: "raised_on_from_date",
    fetchKey: "from_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    setMinDateOfKey: "raised_on_to_date",
  },
  {
    name: "To Date",
    type: "date",
    validation: "text",
    key: "raised_on_to_date",
    fetchKey: "to_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    minDate: "",
  },
  {
    name: "From Date",
    type: "date",
    validation: "text",
    key: "updated_on_from_date",
    fetchKey: "from_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    setMinDateOfKey: "updated_on_to_date",
  },
  {
    name: "To Date",
    type: "date",
    validation: "text",
    key: "updated_on_to_date",
    fetchKey: "to_date",
    value: "",
    errorMessage: "Please enter valid date",
    required: false,
    minDate: "",
  },
];

export const getStagingColor = (stage = "") => {
  let key = "";
  const _stage = stage?.toLowerCase().split(" ").join("");
  switch (_stage) {
    case "pending":
    case "onhold":
    case "rejected":
    case "suspended":
    case "slotrejected":
    case "demorejected":
    case "unsubscribed":
    case "overdue":
    case "consistent":
    case "disabled":
    case "slabreached":
      key = tailwindClasess.statusRed;
      break;
    case "submitted":
    case "advancestage":
    case "booked":
    case "whitelisted":
    case "complete":
    case "actionpendingatcustomer":
      key = tailwindClasess.statusBlue;
      break;
    case "integrationin-progress":
    case "inprogress":
    case "integrationinprogress":
    case "pendingactivation":
    case "requested":
    case "draft":
    case "open":
    case "initiated":
    case "slaapproaching":
      key = tailwindClasess.statusYellow;
      break;
    case "live":
    case "liveonnetwork":
    case "active":
    case "confirmed":
    case "verified":
    case "approved":
    case "successful":
    case "completed":
    case "subscribed":
    case "closed":
    case "compliant":
      key = tailwindClasess.statusGreen;
      break;
    default:
      key = tailwindClasess.statusGrey;
      break;
  }
  return key;
};

export const getUsersList = async (isAdmin, payload) => {
  const data = await apiCallPost(
    isAdmin ? URLS.ADMIN_MENTION_USER_LIST : URLS.NP_MENTION_USER_LIST,
    payload,
    true
  );
  if (data?.data?.status === "success") {
    return data.data.data;
  }
  return {};
};

export const responseHistoryOptions = [
  { label: "All History", value: null },
  { label: "Comments Only", value: false },
];
