import { useEffect, useState } from "react";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import SearchField from "../../../../common/FormsFields/SearchField";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { MapRequirementList } from "../style/styled";

const CreatePlanItemMapRequirementPopup = ({
  setChildToParentValue,
  setShowMsg,
  setIsSuccess,
  selectedObligation,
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
      label: selectPlanitemData?.stage_text,
      value: selectPlanitemData?.stage_text,
    },
  };
  const [tableData, setTableData] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [selectedRows, setSelectedRows] = useState(
    selectedObligation.map((id) => ({ obligation_id: id }))
  );
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
        payload.isObligationListForMap = true;
        payload.stage = selectPlanitemData.stage;
        payload.vertical_type = selectPlanitemData.vertical_type;
      }
      const res = await apiCallPost(URLS.OBLIGATION_LIST, payload, true, false);
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.title,
          };
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  useEffect(() => {
    getObligationList();
  }, [searchKey]);

  const getObligationList = async () => {
    const payload = {
      search: searchKey,
      isObligationListForMap: true,
      stage: selectPlanitemData.stage,
      vertical_type: selectPlanitemData.vertical_type,
      module:
        selectPlanitemData.module === "Integration"
          ? 0
          : selectPlanitemData.module === "Compliance"
          ? 1
          : 2,
    };
    const data = await apiCallPost(URLS.OBLIGATION_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setTableData(data.data.data);
    }
  };

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData, selectedRows]);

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
      const index = prevSelectedRows.findIndex(
        (row) => row.obligation_id === data.obligation_id
      );
      if (index === -1) {
        return [...prevSelectedRows, data];
      } else {
        return [
          ...prevSelectedRows.slice(0, index),
          ...prevSelectedRows.slice(index + 1),
        ];
      }
    });
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "checkbox") {
      return (
        <CheckboxInput
          className="w-24p h-24p mb-0 mx-auto"
          name={`checkbox_${index}`}
          checked={selectedRows.some((row) => {
            return row.obligation_id === data.obligation_id;
          })}
          onChange={() => handleCheckboxChange(data)}
        />
      );
    } else if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "title") {
      return <div dangerouslySetInnerHTML={{ __html: data[item.key] }}></div>;
    } else {
      return data[item.key];
    }
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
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
                Plan Item Title:
              </span>
              <span className="text-colorDarkGrey inline-flex">
                {selectPlanitemData?.title}
              </span>
            </div>

            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-2 sm:gap-x-12p ">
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
                label="Requirement Search"
                className=""
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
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

export default CreatePlanItemMapRequirementPopup;
