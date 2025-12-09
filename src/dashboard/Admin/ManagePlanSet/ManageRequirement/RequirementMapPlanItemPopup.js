import { useEffect, useState } from "react";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import SearchField from "../../../../common/FormsFields/SearchField";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { MapRequirementList } from "../style/styled";

const RequirementMapPlanItem = ({
  setChildToParentValue,
  setShowMsg,
  setIsSuccess,
  getMappedObligationitemList,
  selectPlanitemData,
  editCreatePlanitemPopup,
  setEditCreatePlanitemPopup,
}) => {
  const initialCreatePlanitem = {
    description: selectPlanitemData?.description,
    vertical_type: {
      label: selectPlanitemData?.vertical_type_text,
      value: selectPlanitemData?.vertical_type_text,
    },
    stage: {
      label: selectPlanitemData?.stage,
      value: selectPlanitemData?.stage,
    },
  };
  const [tableData, setTableData] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const obligationListData = {
    status: "success",
    requestId: null,
    data: {
      list: [
        {
          obligation_id: 1,
          title: "Obligation1_Policy",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 10,
          title: "Obligation10_Others",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 2,
          title: "Obligation2_Policy",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 3,
          title: "Obligation3_Policy",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 4,
          title: "Obligation4_Tech",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 5,
          title: "Obligation5_Tech",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 6,
          title: "Obligation6_Ops",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 7,
          title: "Obligation7_Growth",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 8,
          title: "Obligation8_Others",
          status: 1,
          status_text: "Active",
        },
        {
          obligation_id: 9,
          title: "Obligation9_Tech",
          status: 1,
          status_text: "Active",
        },
      ],
      header: [
        {
          title: "Requirement Title",
          key: "title",
        },
        {
          title: "Status",
          key: "status_text",
        },
      ],
    },
  };

  const getObligationList = async () => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return obligationListData;
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await getObligationList();
      setTableData(data.data);
    };

    fetchData();
  }, []);

  useEffect(() => {
    getObligationList();
  }, [searchKey]);

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData]);

  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "checkbox") {
      tableHeads.unshift({ title: "", key: "checkbox" });
    }
    if (tableHeads[1]?.key !== "#") {
      tableHeads.splice(1, 0, { title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };

      column.push(obj);
    });

    setTableHead(column);
  };

  const submitHandler = async (name) => {
    document.body.classList.remove("overflow-hidden");
    if (selectedRows.length > 0) {
      const planitemId = selectPlanitemData.planitem_id;
      const obligationIds = selectedRows.map((row) => row.obligation_id);
      const payload = {
        planitem_id: planitemId,
        obligation_ids: obligationIds,
      };
      const res = await apiCallPost(URLS.MAPPED_OBLIGATION_PLANITEM, payload);
      if (res.status === 200) {
        setIsSuccess(true);
        getMappedObligationitemList();
        if (name === "Submit") {
          setShowMsg("Requirement Mapped successfully to the planitem!"); //set message in tost
          setChildToParentValue(false); // toclose popup
        }
      }
    }
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    if (editCreatePlanitemPopup) {
      setEditCreatePlanitemPopup(false); //disable edit state -it props
    }
  };

  const handleCheckboxChange = (data) => {
    setSelectedRows((prevSelectedRows) => {
      const isSelected = prevSelectedRows.some(
        (row) => row.obligation_id === data.obligation_id
      );
      if (isSelected) {
        return prevSelectedRows.filter(
          (row) => row.obligation_id !== data.obligation_id
        );
      } else {
        return [...prevSelectedRows, data];
      }
    });
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "checkbox") {
      return (
        <CheckboxInput
          className="w-24p h-24p mb-0 mx-auto"
          name={`checkbox_${index}`}
          onChange={() => handleCheckboxChange(data)}
        />
      );
    } else if (item.key == "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else if (item.key == "#") {
      return index + 1;
    } else {
      return data[item.key];
    }
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              Map Requirement To Plan Item
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p py-4p relative overflow-y-auto flex-auto">
            <div className="px-1 py-8p mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap md:flex-nowrap">
              <span className="font-bold text-[#484D68] mr-1 shrink-0">
                Plan Item Description:
              </span>
              <span className="text-colorDarkGrey inline-flex">
                {selectPlanitemData.description}
              </span>
            </div>

            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
              <DropdownInput
                title="Vertical Type"
                name="vertical_type"
                placeholder="Vertical Type"
                value={initialCreatePlanitem.vertical_type}
                required
                className="disable"
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select vertical"
              />

              <DropdownInput
                title="Stage"
                name="stage_type"
                placeholder="Stage"
                value={initialCreatePlanitem.stage}
                required={true}
                className="disable"
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select stage type"
              />
            </div>
            <div className="w-full mb-24p">
              <SearchField
                label="Please provide your certification details."
                className=""
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
              />
            </div>
            <MapRequirementList>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                className="mapRequirement-list border border-colorGreyLight rounded-lg"
              />
            </MapRequirementList>
          </div>
          <div className="p-24p pt-20p grid grid-cols-2 gap-12p md:gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Add Requirement"
              onClickFunc={() => submitHandler("Submit")}
              className={`${selectedRows.length === 0 && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequirementMapPlanItem;
