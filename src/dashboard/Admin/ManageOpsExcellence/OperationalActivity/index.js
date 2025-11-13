import React, { useEffect, useState } from "react";
import Breadcrum from "../../../../common/breadCrum";
import FilterPopup from "../../../../common/FilterPopup";
import SearchField from "../../../../common/FormsFields/SearchField";
import FilterIcon from "../../../../common/icons/FilterIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { inputsJSON } from "./utils ";

import { useNavigate } from "react-router-dom";
import { AdminOpActivity } from "./styled";

const OperationalActivity = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);

  const [listing, setListing] = useState("");
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterCount, setFilterCount] = useState(0);

  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);

  const navigate = useNavigate();

  // Fetch filter metadata on component mount
  useEffect(() => {
    getFilterMeta();
  }, []);

  // Fetch listing data when searchKey or filtersPayload change
  useEffect(() => {
    getListing();
  }, [searchKey, filtersPayload]);

  // Update table content when listing data changes
  useEffect(() => {
    tableRendrer(listing);
  }, [listing]);

  // Fetch autocomplete options when debouncedQuery changes
  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Fetch autocomplete options based on the debounced query
  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_ACTIVITY_LIST,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.newList?.map((item) => {
        let obj = {
          searchX: item.organisationId,
          searchY: item.organisationName,
          searchZ: item.stageText,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  // Fetch listing data based on search key and filters
  const getListing = async () => {
    const payload = {
      search: searchKey || "",
      filters: filtersPayload,
    };
    const res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_ACTIVITY_LIST,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      setListing(res.data.data);
    }
  };

  // Render table data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.adminHeader ? dataSet?.adminHeader : [];
    let tableList = dataSet?.newList;
    if (tableList) {
      setTableBody(tableList);
    }

    // Map header data to column definition for table
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        cell: (data) => contentRenderer(data, item),
        selector: (data) =>
          item?.key == "stageText" ? data?.stageText : data[item.key],
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={"min-w-[60px] button-outline button-small"}
          name="View"
          onClickFunc={() => OpenViewPopup(data)}
        />
      ),
    });

    setTableHead(column);
  };

  // Render content for table cells
  const contentRenderer = (data, item) => {
    if (item.key == "stageText") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else {
      return data[item.key];
    }
  };

  // Handle opening Operational Configuration
  const OpenViewPopup = (data) => {
    navigate("/admin/operational-config", {
      state: data.organisationId,
    });
  };

  // Fetch filter metadata
  const getFilterMeta = async () => {
    const payload = {};
    const res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_ACTIVITY_META,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      updateFilterDropdownOptions(res.data.data);
    }
  };

  // Update filter dropdown options
  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      const obj = {
        ...input,
        value: reset ? "" : input.value,
      };
      if (input.type === "dropdown") {
        let _temp = Array.isArray(filterMetaData[input?.fetchKey])
          ? filterMetaData[input?.fetchKey]
          : [filterMetaData[input?.fetchKey]];
        obj.options = _temp || [];
      }
      return obj;
    });
    setFilterInputs(_filterInputs);
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="font-bold text-xl leading-30p text-colorLightBlack mb-1">
        Operational Activity
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            List Of Network Participants (NP)
          </div>
          <div className="flex flex-wrap items-start justify-between md:flex-row relative w-full md:w-auto gap-12p">
            <div className="flex-auto">
              <SearchField
                label="Search here... "
                className="input-h-36"
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
              />
            </div>
            <div
              onClick={() => setFilterPopup(!filterPopup)}
              className="rounded-[4px] border border-colorDarkGrey/20 min-w-[44px] sm:min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-36p"
            >
              <FilterIcon />
              <span className=" hidden sm:inline-flex">Filter</span>
              {filterCount > 0 && (
                <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                  {filterCount}
                </span>
              )}
            </div>
          </div>
        </div>

        <div
          className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
            tableBody?.length > 0 ? "border" : ""
          } `}
        >
          {tableBody?.length > 0 ? (
            <AdminOpActivity>
              <TableCrud
                className="oper-activity"
                tHead={tableHead}
                tBody={tableBody}
                pagination={true}
              />
            </AdminOpActivity>
          ) : (
            <div className="text-center py-[100px] text-colorDarkGrey text-sm">
              <div className="text-colorLightBlack text-md font-bold">
                No Records found
              </div>
            </div>
          )}
        </div>
      </div>
      {filterPopup ? (
        <FilterPopup
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
        />
      ) : (
        ""
      )}
    </div>
  );
};

export default OperationalActivity;
