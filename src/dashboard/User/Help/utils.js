export const tabData = [
  {
    id: 1,
    name: "Issues Related to Portal",
    key: "Issues Related to Portal",
    selected: true,
  },
  {
    id: 2,
    name: "Issues Related to Production",
    key: "Issues Related to Production",
    selected: false,
  },
  {
    id: 3,
    name: "Issues Related to Compliance",
    key: "Issues Related to Compliance",
    selected: false,
  },
];

// Form Dropdown values
export const subCategoriesOption = [
  { value: "Tech Integration", label: "Tech Integration" },
  { value: "Order processing", label: "Order processing" },
  { value: "Return/ Refund", label: "Return/ Refund" },
  {
    value: "Customer Grievance related (IGM)",
    label: "Customer Grievance related (IGM)",
  },
  { value: "Payout related(RSF)", label: "Payout related(RSF)" },
];

export const apiCallOptions = [
  { value: "Search / On_Search", label: "Search / On_Search" },
  { value: "Select / On_Select", label: "Select / On_Select" },
  { value: "Init / On_Init", label: "Init / On_Init" },
  { value: "Confirm / On_Confirm", label: "Confirm / On_Confirm" },
  { value: "Status / On_Status", label: "Status / On_Status" },
  { value: "Cancel / On_Cancel", label: "Cancel / On_Cancel" },
  { value: "Update / On_Update", label: "Update / On_Update" },
  { value: "Track/ On_Track", label: "Track/ On_Track" },
  { value: "Support / On_Support", label: "Support / On_Support" },
  { value: "Rating / On_Rating", label: "Rating / On_Rating" },
  { value: "Issue / On_Issue", label: "Issue / On_Issue" },
  { value: "Issue_Status/ On", label: "Issue_Status/ On" },
  { value: "Issue_Status", label: "Issue_Status" },
  {
    value: "Receiver_Recon/ On_Receiver_Recon",
    label: "Receiver_Recon/ On_Receiver_Recon",
  },
  { value: "Others", label: "Others" },
  { value: "Not Applicable", label: "Not Applicable" },
];

export const issueTypeJSON = [
  {
    id: "Tech Integration",
    data: [
      {
        value: "NACK to request / response",
        label: "NACK to request / response",
      },
      {
        value: "Request / response not sent / received",
        label: "Request / response not sent / received",
      },
      {
        value: "No API trigger post ACK",
        label: "No API trigger post ACK",
      },
      {
        value: "Others",
        label: "Others",
      },
    ],
  },
  {
    id: "Order processing",
    data: [
      {
        value: "Order status mismatch",
        label: "Order status mismatch",
      },
      {
        value: "Pending in process orders",
        label: "Pending in process orders",
      },
      {
        value: "Cancellations",
        label: "Cancellations",
      },
      {
        value: "Pending RTO",
        label: "Pending RTO",
      },
      {
        value: "Others",
        label: "Others",
      },
    ],
  },
  {
    id: "Return/ Refund",
    data: [
      {
        value: "Pending returns",
        label: "Pending returns",
      },
      {
        value: "Pending refunds",
        label: "Pending refunds",
      },
      {
        value: "Others",
        label: "Others",
      },
    ],
  },
  {
    id: "Customer Grievance related (IGM)",
    data: [
      {
        value: "Response not received from BAP/BPP",
        label: "Response not received from BAP/BPP",
      },
      {
        value: "Incorrect response / resolution provided",
        label: "Incorrect response / resolution provided",
      },
      {
        value: "TAT breach for customer grievance",
        label: "TAT breach for customer grievance",
      },
      {
        value: "NACK received",
        label: "NACK received",
      },
      {
        value: "Others",
        label: "Others",
      },
    ],
  },
  {
    id: "Payout related(RSF)",
    data: [
      {
        value: "Payout not received",
        label: "Payout not received",
      },
      {
        value: "Payout amount mismatch",
        label: "Payout amount mismatch",
      },
      {
        value: "Payout delayed",
        label: "Payout delayed",
      },
      {
        value: "Others",
        label: "Others",
      },
    ],
  },
];

export const issueSubTypeOptions = {
  issue1: [
    {
      value: "Missing value of a mandatory field",
      label: "Missing value of a mandatory field",
    },
    {
      value: "Error in data type",
      label: "Error in data type",
    },
    {
      value: "Other",
      label: "Other",
    },
  ],
  issue2: [
    {
      value: "Missing value of a mandatory field",
      label: "Missing value of a mandatory field",
    },
    {
      value: "Error in data type",
      label: "Error in data type",
    },
    {
      value: "Other",
      label: "Other",
    },
  ],
};
