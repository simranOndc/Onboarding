import moment from "moment";
import React, { useEffect, useState } from "react";
import Breadcrum from "../../../../common/breadCrum";
import FilterPopup from "../../../../common/FilterPopup";
import SearchField from "../../../../common/FormsFields/SearchField";
import FilterIcon from "../../../../common/icons/FilterIcon";
import MultipleResourceLink from "../../../../common/MultipleResourceLink";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { inputsJSON } from "./utils ";
import View from "./View";

import { AdminInfoHubOffer } from "./styled";

const ViewOffers = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);

  const [listing, setListing] = useState("");
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterCount, setFilterCount] = useState(0);

  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [showViewPopUp, setShowViewPopUp] = useState(false); //ok
  const [selectedUser, setSelectedUser] = useState("");
  const [isViewResourceLink, setIsViewResourceLink] = useState(false);
  const [viewResourceLinkData, setViewResourceLinkData] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);

  useEffect(() => {
    getFilterMeta();
  }, []);

  useEffect(() => {
    getListing();
  }, [searchKey, filtersPayload]);

  useEffect(() => {
    tableRendrer(listing);
  }, [listing]);

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.ADMIN_VIEW_OFFERS_LISTING,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.organisationDetails.ID,
          searchY: item.organisationDetails.Name,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  const getListing = async () => {
    const payload = {
      organisationSearch: searchKey || "",
      filters: filtersPayload,
    };
    const res = await apiCallPost(
      URLS.ADMIN_VIEW_OFFERS_LISTING,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      setListing(res.data.data);
    }
  };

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
        cell: (data) => contentRenderer(data, item),
        selector: (data) => data[item.key],
        sortable:
          item.key == "offerName" || item.key == "organisationDetails"
            ? false
            : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Contact",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={"min-w-[70px] button-outline button-small"}
          name="View"
          onClickFunc={() => OpenViewPopup(data)}
        />
      ),
    });

    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key === "organisationDetails") {
      return (
        <div>
          <p>ID:{data[item.key]?.ID}</p>
          <p>Name:{data[item.key]?.Name}</p>
          <p>Website:{data[item.key]?.website}</p>
        </div>
      );
    } else if (item.key == "startDate" || item.key == "endDate") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };
  const OpenViewPopup = (data) => {
    setSelectedUser(data);
    setShowViewPopUp(true);
  };
  const getFilterMeta = async () => {
    const payload = {};
    const res = await apiCallPost(
      URLS.ADMIN_VIEW_OFFERS_FILTER_META,
      payload,
      true
    );
    if (res?.status === 200 && res?.data?.data) {
      updateFilterDropdownOptions(res.data.data);
    }
  };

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

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          View Offers
        </div>
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            List Of Network Participants (NP)
          </div>
          <div className="flex flex-wrap items-start justify-between md:flex-row relative w-full md:w-auto gap-12p">
            <div className="w-full sm:w-auto">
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
              className="rounded-[4px] border border-colorDarkGrey/20 min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-36p"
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

        <div
          className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
            tableBody?.length > 0 ? "border" : ""
          } `}
        >
          {tableBody?.length > 0 ? (
            <AdminInfoHubOffer>
              <TableCrud
                className="info-hub-offer"
                tHead={tableHead}
                tBody={tableBody}
                pagination={true}
              />
            </AdminInfoHubOffer>
          ) : (
            <div className="text-center py-[100px] text-colorDarkGrey text-sm">
              <div className="text-colorLightBlack text-md font-bold">
                No Records found
              </div>
            </div>
          )}
        </div>
      </div>

      {showViewPopUp && (
        <View
          setShowViewPopUp={setShowViewPopUp}
          selectedUser={selectedUser}
          setIsViewResourceLink={setIsViewResourceLink}
          setViewResourceLinkData={setViewResourceLinkData}
        />
      )}
      {isViewResourceLink && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewResourceLink && (
        <MultipleResourceLink
          setShowInfo={setIsViewResourceLink}
          viewResourceLinkModel={viewResourceLinkData}
        />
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
    </div>
  );
};

export default ViewOffers;
