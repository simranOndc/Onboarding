import React, { useEffect, useState } from "react";
import FilterPopup from "../../../../common/FilterPopup";
import SearchField from "../../../../common/FormsFields/SearchField";
import Breadcrum from "../../../../common/breadCrum";
import FilterIcon from "../../../../common/icons/FilterIcon";
import { apiCallPost } from "../../../../utils/api";
import { isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import NetworkParticipantListing from "./NetworkParticipantListing";
import { inputsJSON } from "./utils";

import { tailwindClass } from "./tailwindClasses";

const OpsExceDashboard = () => {
  const [userList, setUserList] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState("");

  // Fetch the user list when search key or filters payload changes
  useEffect(() => {
    getUserList(filtersPayload);
  }, [searchKey, filtersPayload]);

  // Fetch autocomplete options when the debounced query changes
  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete(debouncedQuery);
    }
  }, [debouncedQuery]);

  // Fetch filter metadata on component mount
  useEffect(() => {
    getFilterMetaData();
  }, []);

  // Function to get autocomplete options based on the debounced query
  const getAutoComplete = async (debouncedQuery) => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.search = Number.isInteger(debouncedQuery)
        ? debouncedQuery.toString()
        : debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.OPS_NETWORK_PARTICIPANTS,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.organisation_id,
          searchY: item.entity_name,
          searchZ: item.network_status,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  // Function to get the list of users based on filters
  const getUserList = async (
    filters = filtersPayload,
    page = 1,
    perPage = 10
  ) => {
    const payload = {
      page_number: page,
      page_size: perPage,
      search:
        (Number.isInteger(searchKey) ? searchKey.toString() : searchKey) || "",
      filters,
    };
    const data = await apiCallPost(
      URLS?.OPS_NETWORK_PARTICIPANTS,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      setUserList(data?.data?.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  // Function to get filter metadata
  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.OPS_NETWORK_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      updateFilterDropdownOptions(data, false);
    }
  };

  // Function to update filter dropdown options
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

  // Function to open the filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  return (
    <div className={tailwindClass.contentBody}>
      <Breadcrum />
      <div className={tailwindClass.innerBox}>Dashboard</div>

      <div className={tailwindClass.box}>
        <div className={tailwindClass.box_head}>
          <div className={tailwindClass.box_head_text}>
            List Of Network Participants (NP)
          </div>
          <div className={tailwindClass.search_box}>
            <div className={tailwindClass.search_box_inner}>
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
              className={tailwindClass.filter_box}
            >
              <FilterIcon width="18" height="18" />
              <span className="hidden md:inline-flex">Filter</span>
              {filterCount > 0 && (
                <span className={tailwindClass.filter_count}>
                  {filterCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* User Table Call and passing props */}
        <NetworkParticipantListing
          perPage={perPage}
          setPerPage={setPerPage}
          totalPages={totalPages}
          filtersPayload={filtersPayload}
          getUserList={getUserList}
          userList={userList}
        />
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

export default OpsExceDashboard;
