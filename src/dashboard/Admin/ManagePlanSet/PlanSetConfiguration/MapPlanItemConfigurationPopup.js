/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import SearchField from "../../../../common/FormsFields/SearchField";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { createOptions, getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { MapRequirementList } from "../style/styled";

const MapPlanItemConfigurationPopup = ({
  setChildToParentValue,
  selectedPlanSet,
  tabsData,
  stageData = [],
  getSelectedRows,
  selectedItems,
  verticalType,
}) => {
  const [tableBody, setTableBody] = useState([]);
  const [searchKey, setSearchKey] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedRowsID, setSelectedRowsID] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [filterValues, setFilterValues] = useState({
    stage: {},
    vertical_type: {},
    search: "",
  });

  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");

  useEffect(() => {
    if (tabsData?.length) {
      const filterData = tabsData?.find((item) => {
        if (item.id == verticalType) {
          return item;
        }
      });
      getManagePlanitemList({ vertical_type: filterData?.id, stage: "" });
      setFilterValues({
        ...filterValues,
        vertical_type: { value: filterData?.id, label: filterData?.name },
      });
    }
  }, [tabsData]);

  useEffect(() => {
    let getIds = [];
    selectedItems.map((data) => {
      getIds.push(data.planitem_id);
    });
    setSelectedRowsID(getIds);
    setSelectedRows(selectedItems);
  }, [selectedItems]);

  const getManagePlanitemList = async (valueSet, page = 1, perPage = 20) => {
    const payload = {
      vertical_type: valueSet?.vertical_type
        ? valueSet.vertical_type
        : filterValues.vertical_type.value,
      search: valueSet.search ? valueSet.search : "",
      stage: valueSet.stage ? valueSet?.stage : filterValues.stage.value,
      module:
        selectedPlanSet?.module == "Integrations Plan-Set"
          ? 0
          : selectedPlanSet?.module == "Operational Plan-Set"
          ? 2
          : 1,
      is_planset: 1,
      page_number: page,
      page_size: perPage,
    };
    const data = await apiCallPost(URLS.MANAGE_PLAN_ITEM_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setTableBody(data?.data?.data?.list);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  const handleCheckboxChange = (data) => {
    setSelectedRows((prevSelectedRows) => {
      const isSelected = prevSelectedRows.some(
        (row) => row.planitem_id === data.planitem_id
      );

      if (isSelected) {
        return prevSelectedRows.filter(
          (row) => row.planitem_id !== data.planitem_id
        );
      } else {
        return [...prevSelectedRows, data];
      }
    });
    setSelectedRowsID((prevSelectedRows) => {
      const isSelected = prevSelectedRows.some(
        (row) => row === data.planitem_id
      );

      if (isSelected) {
        return prevSelectedRows.filter((row) => row !== data.planitem_id);
      } else {
        return [...prevSelectedRows, data.planitem_id];
      }
    });
  };

  const columns = [
    {
      name: "",
      selector: (data, index) => (
        <CheckboxInput
          className="w-24p h-24p mb-0 mx-auto"
          name={`checkbox_${index}`}
          checked={selectedRowsID.includes(data.planitem_id)}
          onChange={() => handleCheckboxChange(data)}
        />
      ),
    },
    {
      name: "ID",
      selector: (data) => data.planitem_id,
    },
    {
      name: "Plan Item Title",
      selector: (data) => data.title,
    },

    {
      name: "Mapped Req. Count",
      selector: (data) => data?.req_count,
    },
    {
      name: "Status",
      selector: (data) => (
        <div className={getStagingColor(data.status_text)}>
          {data.status_text}
        </div>
      ),
    },
  ];
  const getAutoComplete = async () => {
    const payload = {
      vertical_type: filterValues.vertical_type.value
        ? filterValues.vertical_type.value
        : "",
      stage: filterValues.stage.value ? filterValues.stage.value : "",
      search: debouncedQuery,
      is_planset: 1,
    };
    const res = await apiCallPost(
      URLS.MANAGE_PLAN_ITEM_LIST,
      payload,
      true,
      false
    );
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

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  useEffect(() => {
    if (searchKey !== null) {
      getManagePlanitemList({
        vertical_type: "",
        stage: "",
        search: searchKey,
      });
    }
  }, [searchKey]);

  // Function to handle per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getManagePlanitemList(
      {
        vertical_type: filterValues.vertical_type.value,
        stage: filterValues.stage.value,
        search: searchKey,
      },
      1,
      perPageNum
    );
  };
  const handlePageChange = (pageNum) => {
    getManagePlanitemList(
      {
        vertical_type: filterValues.vertical_type.value,
        stage: filterValues.stage.value,
        search: searchKey,
      },
      pageNum,
      perPage
    );
  };

  const submitHandler = async () => {
    getSelectedRows(selectedRows);
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              Map Plan Item to Configuration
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
            <div className="mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center">
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    Role -
                  </span>
                  <span className="inline-flex">
                    {selectedPlanSet?.role_name}
                  </span>
                </div>
              </div>
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    Domain -
                  </span>
                  <span className="inline-flex">
                    {selectedPlanSet?.category_name}
                  </span>
                </div>
              </div>
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    Transaction Type -
                  </span>
                  <span className="inline-flex">
                    {selectedPlanSet?.transaction_name}
                  </span>
                </div>
              </div>
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    API -
                  </span>
                  <span className="inline-flex">
                    {selectedPlanSet?.version}
                  </span>
                </div>
              </div>
            </div>
            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Vertical Type"
                name="vertical_type"
                placeholder="Vertical Type"
                options={
                  selectedPlanSet?.module === "Integrations Plan-Set"
                    ? createOptions(tabsData, "name", "id")?.filter(
                        (xItem) => xItem?.label !== "Generic"
                      )
                    : createOptions(tabsData, "name", "id")
                }
                value={filterValues.vertical_type}
                onChange={(selectedOption) => {
                  getManagePlanitemList({
                    vertical_type: selectedOption.value,
                    stage: filterValues.stage.value,
                  });
                  setFilterValues({
                    ...filterValues,
                    vertical_type: selectedOption,
                  });
                }}
              />

              <DropdownInput
                title="Stage"
                name="stage_type"
                placeholder="Stage"
                options={createOptions(stageData, "label", "value")}
                value={filterValues.stage}
                onChange={(selectedOption) => {
                  getManagePlanitemList({
                    vertical_type: filterValues.vertical_type.value,
                    stage: selectedOption.value,
                  });
                  setFilterValues({ ...filterValues, stage: selectedOption });
                }}
                className={
                  selectedPlanSet?.module != "Integrations Plan-Set" &&
                  "disable"
                }
              />
            </div>
            <div className="w-full mb-24p">
              <SearchField
                label="Search Plan Item"
                className=""
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
              />
            </div>
            <MapRequirementList>
              <TableCrud
                tHead={columns}
                tBody={tableBody}
                expandableRows={false}
                className="mapRequirement-list border border-colorGreyLight rounded-lg"
                pagination={true}
                paginationServer={true}
                paginationPerPage={perPage}
                totalPages={totalPages}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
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
              name="Add Plan Item"
              onClickFunc={submitHandler}
              className={`${selectedRows.length === 0 && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPlanItemConfigurationPopup;
