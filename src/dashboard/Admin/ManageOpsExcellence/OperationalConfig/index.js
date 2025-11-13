import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Breadcrum from "../../../../common/breadCrum";
import FilterPopup from "../../../../common/FilterPopup";
import SearchField from "../../../../common/FormsFields/SearchField";
import BackIcon from "../../../../common/icons/BackIcon";
import FilterIcon from "../../../../common/icons/FilterIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import ProfileInfo from "./ProfileInfo";
import { AdmindashActivity } from "./styled";
import { inputsJSON } from "./utils ";

const OperationalConfig = () => {
  // State variables to manage various states of the component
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
  const [profileDetails, setProfileDetails] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const organisationId = location?.state;

  // Fetch filter metadata when organisationId changes
  useEffect(() => {
    if (organisationId) {
      getFilterMeta();
    }
  }, [organisationId]);

  // Fetch listing data and navigate if organisationId is missing
  useEffect(() => {
    if (organisationId) {
      getListing();
    } else {
      navigate("/admin/operational-activity");
    }
  }, [organisationId, searchKey, filtersPayload]);

  // Render table when listing data changes
  useEffect(() => {
    tableRendrer(listing);
  }, [listing, profileDetails]);

  // Fetch autocomplete options when debouncedQuery changes
  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Fetch profile details when organisationId changes
  useEffect(() => {
    if (organisationId) {
      getDetails();
    }
  }, [organisationId]); //orgNameUpdated

  // Function to fetch autocomplete options based on the search query
  const getAutoComplete = async () => {
    let payload = { organisation_id: organisationId };
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_CONFIG_LIST,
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
          searchU: item.transaction_type,
          searchV: item.api_version,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  // Function to fetch listing data
  const getListing = async () => {
    const payload = {
      organisation_id: organisationId,
      search: searchKey || "",
      filters: filtersPayload,
    };
    const res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_CONFIG_LIST,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      setListing(res.data.data);
    }
  };

  // Function to render table with data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.adminHeader ? dataSet?.adminHeader : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={"min-w-[70px] button-outline button-small"}
          name={data?.is_verify == 1 ? "Verify" : "View"}
          onClickFunc={() => OpenViewPopup(data, profileDetails)}
        />
      ),
    });

    setTableHead(column);
  };

  // Function to navigate optional requirement with data
  const OpenViewPopup = (data, orgDetails) => {
    navigate("/admin/operational-requirement", {
      state: {
        ...data,
        organisation_id: orgDetails.organisation_id,
        organisation_name: orgDetails.name,
      },
    });
  };

  // Function to fetch filter metadata
  const getFilterMeta = async () => {
    const payload = { organisation_id: organisationId };
    const res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_CONFIG_META,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      updateFilterDropdownOptions(res.data.data);
    }
  };

  // Function to update filter dropdown options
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
        obj.options = filterMetaData[input?.fetchKey] || [];
      }
      return obj;
    });
    setFilterInputs(_filterInputs);
  };

  // Function to fetch profile details
  const getDetails = async () => {
    let payload = {
      organisation_id: organisationId,
    };
    let res = await apiCallPost(
      URLS.ADMIN_OPRATIONAL_HEADER_INFO,
      payload,
      true
    );
    if (res?.status === 200) {
      setProfileDetails(res?.data?.data);
    }
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          <span
            onClick={() => navigate(-1)}
            className="cursor-pointer mr-8p inline-block h-24p"
          >
            <BackIcon />
          </span>
          Operational Activity
        </div>
      </div>
      <ProfileInfo
        profileDetails={profileDetails} // state with initial value false
      />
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
              <span className="hidden sm:inline-flex">Filter</span>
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
            <AdmindashActivity>
              <TableCrud
                className="dash-oper-activity"
                tHead={tableHead}
                tBody={tableBody}
                pagination={true}
              />
            </AdmindashActivity>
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

export default OperationalConfig;
