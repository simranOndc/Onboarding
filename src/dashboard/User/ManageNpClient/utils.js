export const tabData = [
  {
    id: 1,
    name: "NP List",
    tabName: "np-list",
    completed: false,
    selected: true,
    pending: 0,
  },
  {
    id: 2,
    name: "Unmap NP Configuration",
    tabName: "unmap-np-configuration",
    completed: false,
    selected: false,
    pending: 0,
  },
];

export const inputsJSON = [
  {
    name: "Alliance Status",
    type: "dropdown",
    validation: "",
    key: "status",
    fetchKey: "status",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid offer type",
    options: [],
    required: false,
  },
  {
    name: "Modified By",
    type: "dropdown",
    validation: "",
    key: "modified_by",
    fetchKey: "modifiedByIds",
    value: "",
    multiSelect: true,
    errorMessage: "Please select valid applicable to",
    options: [],
    required: false,
  },
  ];
