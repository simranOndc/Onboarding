import React, { useEffect, useState } from "react";
import { ManageHistoryTable } from "./styled";
import TableCrud from "../../../../../common/tableCrud";
import moment from "moment";
import SearchField from "../../../../../common/FormsFields/SearchField";
import BackIcon from "../../../../../common/icons/BackIcon";
import { apiCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import ViewList from "../../ViewList";
import { getStagingColor, isEmpty } from "../../../../../utils/common";
import FilterPopup from "../../../../../common/FilterPopup";
import FilterIcon from "../../../../../common/icons/FilterIcon";
import { StagInputsJSON, inputsJSON } from "../../utils";
import CommonPopup from "../../../../../common/popup";
import EyeShow from "../../../../../common/icons/EyeShow";

const ActivityHistory = (props) => {
  const { selectedTabId, changeTab, isOpenActivityHistory } = props;
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [historyData, setHistoryData] = useState({});
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(
    selectedTabId == 2
      ? JSON.parse(JSON.stringify(inputsJSON))
      : JSON.parse(JSON.stringify(StagInputsJSON))
  );
  const [filtersPayload, setFiltersPayload] = useState({});

  const [regDomainData, setRegDomainData] = useState(false);
  const [regDomains, setRegDomains] = useState();

  useEffect(() => {
    if (isOpenActivityHistory) {
      getActivityHistoryList();
    }
  }, [isOpenActivityHistory, searchKey, filtersPayload]);

  useEffect(() => {
    getMeta();
  }, []);

  const getMeta = async () => {
    const res = await apiCallPost(URLS.ENV_ACCESS_META, {}, true);
    if (res?.data?.status === "success") {
      const result = res?.data?.data;
      updateFilterDropdownOptions(result, false);
    }
  };

  const getActivityHistoryList = async (filters = filtersPayload) => {
    const payload = {
      search: searchKey || "",
      stage_id: selectedTabId,
      filters,
    };

    const data = await apiCallPost(URLS.GET_ACTIVITY_HISTORY, payload, true);
    if (data.status === 200 && data.data.data) {
      setHistoryData(data.data.data);
    }
  };

  useEffect(() => {
    tableRendrer(historyData);
  }, [historyData]);

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.result;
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
      selector: (singleItem) => (
        <div className="flex items-center justify-center gap-x-1">
          <div
            className=" cursor-pointer text-bgDarkBlue font-bold"
            onClick={() => viewItemData(singleItem)}
          >
            <EyeShow color="#00AEEF" />
          </div>
        </div>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "created_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "domain_names") {
      const domainData = data[item.key];
      const domainDataVals = domainData.split(",");
      return (
        <div className="flex flex-wrap flex-col w-full">
          <div className="w-full flex flex-wrap gap-6p">
            {domainDataVals.slice(0, 3).map((domainDataVal, index) => {
              return (
                <div key={index} className="w-full">
                  {domainDataVal}
                </div>
              );
            })}
          </div>
          {domainDataVals?.length > 3 && (
            <div
              onClick={() => openViewMoreDomain(domainDataVals)}
              className="mt-6p font-bold text-colorDarkBlue cursor-pointer"
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else {
      return data[item.key];
    }
  };

  const viewItemData = (data) => {
    setIsViewOpen(!isViewOpen);
    setSelectedUser(data);
  };

  const closePopUp = () => setIsViewOpen(!isViewOpen);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      payload.stage_id = selectedTabId;
      const res = await apiCallPost(
        URLS.GET_ACTIVITY_HISTORY,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.result?.map((item) => {
          let obj = {};
          obj.searchX = item?.organisation_name;
          obj.searchZ = item?.role_name;
          obj.searchU = item?.domain_names;
          obj.searchS = item?.environment_access_id;
          if (selectedTabId !== 2) {
            obj.searchY = item?.subscriber_id;
          } else {
            obj.searchY = item?.transaction_type;
            obj.searchV = item?.api_version;
          }
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  const updateFilterDropdownOptions = (filterMetaDatas = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
      setFiltersPayload({});
    }
    const _filterInputs = filterInputs.map((input) => {
      const options = filterMetaDatas[input?.fetchKey];
      if (input.type === "dropdown" || input.type === "nested-dropdown") {
        return {
          ...input,
          options: options?.length ? options : input?.options || [],
          value: reset ? "" : input?.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  const openViewMoreDomain = (domainDataVals) => {
    setRegDomains(domainDataVals);
    setRegDomainData(true);
  };

  return (
    <>
      <div className="flex relative justify-between text-base text-colorLightBlack pb-1 flex-wrap">
        <span
          onClick={() => changeTab(selectedTabId)}
          className="cursor-pointer inline-block mb-20p md:mb-0"
        >
          <BackIcon />
          <span className="font-bold inline-block ml-1">Activity History</span>
        </span>

        <div className="flex flex-wrap w-full md:w-auto">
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
            onClick={() => openFilterPopup()}
            className="rounded-[4px] border border-colorDarkGrey/20 ml-12p min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-36p absolute right-0 top-[0px] md:static"
          >
            <FilterIcon />
            Filter
            {filterCount > 0 && (
              <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                {filterCount}
              </span>
            )}
          </div>
        </div>
      </div>
      <ManageHistoryTable>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="manageEnvHistory border border-colorGreyLight rounded-lg"
        />
      </ManageHistoryTable>
      {isViewOpen && (
        <ViewList
          isViewOpen={isViewOpen}
          title={"View Request"}
          setClose={closePopUp}
          selectedData={selectedUser}
        />
      )}
      {regDomainData && (
        <CommonPopup
          setShowInfo={setRegDomainData}
          title={"Registry Domains"}
          submitBtn={true}
          btnOne="Close"
          handleClosePopup={() => setRegDomainData(false)}
        >
          <ul className="ml-20p list-disc">
            {regDomains?.map((regDomain, index) => (
              <li key={index}>{regDomain}</li>
            ))}
          </ul>
        </CommonPopup>
      )}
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
    </>
  );
};

export default ActivityHistory;
