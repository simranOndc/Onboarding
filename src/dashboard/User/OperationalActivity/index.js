import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import FilterIcon from "../../../common/icons/FilterIcon";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { NPOperActivity } from "./styled";
import { inputsJSON } from "./utils";

const OperationalActivity = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [dataSet, setDataSet] = useState({});
  const navigate = useNavigate();

  // Fetch metadata on component mount
  useEffect(() => {
    getMetaData();
  }, []);

  // Fetch data whenever searchKey or filtersPayload change
  useEffect(() => {
    getData();
  }, [searchKey, filtersPayload]);

  // Fetch data from API
  const getData = async (filters = filtersPayload) => {
    const payload = {
      search: searchKey,
      filters,
    };
    const data = await apiCallPost(URLS.OPERTIONAL_CONFIG_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setDataSet(data?.data?.data);
    }
  };

  // Render table whenever dataSet changes
  useEffect(() => {
    tableRendrer(dataSet);
  }, [dataSet]);

  // Fetch autocomplete options based on debounced query
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }

      const res = await apiCallPost(
        URLS.OPERTIONAL_CONFIG_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.configuration_id,
            searchY: item.role_name,
            searchZ: item.domain,
            searchU: item.api_version,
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

  // Render table head based on dataSet
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => contentRenderer(data, item),
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (item) => (
        <button
          onClick={() =>
            navigate(
              `/comply-operational-activity?id=${item?.organisation_interest_id}`
            )
          }
          className="py-[5px] px-5p text-sm font-bold border-colorDarkBlue text-colorDarkBlue border-[2px] rounded-[4px] cursor-pointer min-w-[90px]"
        >
          comply
        </button>
      ),
    });
    setTableHead(column);
  };

  // Render content for each cell based on item key
  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "startDate" || item.key == "endDate") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };

  // Fetch metadata for filter dropdown options
  const getMetaData = async () => {
    const payload = {};
    const data = await apiCallPost(
      URLS.OPERTIONAL_CONFIG_LIST_META,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      updateFilterDropdownOptions(data.data.data, false);
    }
  };

  // Update filter dropdown options
  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      if (input.type === "dropdown") {
        return {
          ...input,
          options: filterMetaData[input?.fetchKey] || [],
          value: reset ? "" : input.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="flex flex-wrap pb-1 justify-between gap-1">
          <div className="font-bold text-xl leading-30p text-colorLightBlack">
            Operational Activity
          </div>
        </div>
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
          <div className="flex justify-between items-center text-base text-colorLightBlack pb-1 flex-wrap">
            <div className="flex flex-col">
              <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
                List of Operational Activity
              </span>
            </div>
            <div className="flex relative w-full md:w-auto">
              <div className="flex flex-col relative w-full md:w-auto">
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
                onClick={() => setFilterPopup(true)}
                className="rounded-[4px] border border-colorDarkGrey/20 ml-12p min-w-[44px] md:min-w-[87px] flex justify-center md:justify-between items-center px-8p text-sm cursor-pointer h-36p "
              >
                <FilterIcon />
                <span className=" hidden md:inline-flex">Filter</span>
                {filterCount > 0 && (
                  <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                    {filterCount}
                  </span>
                )}
              </div>
            </div>
          </div>
          <NPOperActivity>
            <TableCrud
              tHead={tableHead}
              tBody={tableBody}
              expandableRows={false}
              className="np-oper-activity border border-colorGreyLight rounded-lg"
            />
          </NPOperActivity>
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
    </div>
  );
};

export default OperationalActivity;
