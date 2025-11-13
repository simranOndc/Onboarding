import React, { useEffect, useState } from "react";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import TableCrud from "../../../../common/tableCrud";
import { MapRequirementList } from "../style/styled";
import SearchField from "../../../../common/FormsFields/SearchField";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

const MapRequirementsPopup = ({
  setChildToParentValue,
  selectedPlanSet,
  tabsData,
  getSelectedRows = () => {},
  selectedItems = [],
}) => {
  const [tableBody, setTableBody] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedRowsID, setSelectedRowsID] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [filterValues, setFilterValues] = useState({
    stage: {},
    vertical_type: {},
    search: "",
  });

  useEffect(() => {
    if (tabsData?.length) {
      getManagePlanitemList({ vertical_type: tabsData[0]?.id, stage: "" });
      setFilterValues({
        ...filterValues,
        vertical_type: { value: tabsData[0]?.id, label: tabsData[0]?.name },
      });
    }
  }, [tabsData]);

  useEffect(() => {
    if (selectedItems.length) {
      let getIds = [];
      selectedItems.forEach((data) => {
        getIds.push(data.obligation_id);
      });
      setSelectedRowsID(getIds);
      setSelectedRows(selectedItems);
    }
  }, [selectedItems]);

  const getManagePlanitemList = async (valueSet) => {
    const payload = {
      planitem_id: selectedPlanSet?.planitem_id,
      search: valueSet.search ? valueSet.search : "",
    };
    const data = await apiCallPost(URLS.MAPPED_OBLIGATION_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setTableBody(data?.data?.data?.transformedData);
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
        return [data, ...prevSelectedRows];
      }
    });
    setSelectedRowsID((prevSelectedRows) => {
      const isSelected = prevSelectedRows.some(
        (row) => row === data.obligation_id
      );

      if (isSelected) {
        return prevSelectedRows.filter((row) => row !== data.obligation_id);
      } else {
        return [data.obligation_id, ...prevSelectedRows];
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
          checked={selectedRowsID.includes(data.obligation_id)}
          onChange={() => handleCheckboxChange(data)}
        />
      ),
    },
    {
      name: "#",
      selector: (data, key) => key + 1,
    },
    {
      name: "Requirement Title",
      selector: (data) => data.title,
    },
    {
      name: "Requirement ID",
      selector: (data) => data.obligation_id,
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

  useEffect(() => {
    const getAutoComplete = async () => {
      const payload = {
        planitem_id: selectedPlanSet?.planitem_id,
        search: debouncedQuery,
      };
      const res = await apiCallPost(
        URLS.MAPPED_OBLIGATION_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.transformedData?.map((item) => {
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
    getManagePlanitemList({
      vertical_type: "",
      stage: "",
      search: searchKey,
    });
  }, [searchKey]);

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
              Map requirements to Configuration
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
                    Title -
                  </span>
                  <span className="inline-flex">{selectedPlanSet?.title}</span>
                </div>
              </div>
            </div>
            <div className="w-full mb-24p">
              <SearchField
                label="Search Requirements"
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
              onClickFunc={submitHandler}
              className={`${selectedRows.length === 0 && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapRequirementsPopup;
