import moment from "moment";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import FilterPopup from "../../../common/FilterPopup";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import FilterIcon from "../../../common/icons/FilterIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import SearchBar from "./SearchBar";
import View from "./View";
import { InfoHubOffer } from "./styled";
import { inputsJSON } from "./utils ";

const InfoHub = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [offersData, setOffersData] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [isViewResourceLink, setIsViewResourceLink] = useState(false);
  const [viewResourceLinkData, setViewResourceLinkData] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [searchpayload, setSearchpayload] = useState("");
  const [filtersPayload, setFiltersPayload] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const userData = useSelector((state) => state?.userDetails?.user);

  // Fetch the list of offers when search or filter criteria change
  useEffect(() => {
    getOfferList();
  }, [searchpayload, filtersPayload]);

  // Update table rendering when offersData or selectedUser changes
  useEffect(() => {
    if (offersData) {
      tableRendrer(offersData);
    }
  }, [offersData, selectedUser]);

  // Function to fetch the list of offers from the API
  const getOfferList = async (
    page = 1,
    perPage = 20,
    filters = filtersPayload
  ) => {
    const payload = {
      ...searchpayload,
      filters,
      page_number: page,
      page_size: perPage,
    };
    const data = await apiCallPost(URLS.NP_OFFER_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setOffersData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  // Function to render table columns based on dataSet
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
        sortable:
          item.key == "organisationDetails" || item.key == "status_text"
            ? false
            : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Details",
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

  // Function to render content based on column type
  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "startDate" || item.key == "endDate") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key === "organisationDetails") {
      return (
        <div>
          <p>ID: {data[item.key]?.ID}</p>
          <p>Name: {data[item.key]?.Name}</p>
          <p>Website:{data[item.key]?.website}</p>
        </div>
      );
    } else {
      return data[item.key];
    }
  };

  // Function to open the view popup with selected user data
  const OpenViewPopup = (data) => {
    setSelectedUser(data);
    setShowViewPopUp(true);
  };

  // Function to open the filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  // Fetch filter metadata on component mount
  useEffect(() => {
    getFilterMetaData();
  }, []);

  // Function to fetch filter metadata from the API
  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.NP_OFFER_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;

      updateFilterDropdownOptions(data, false);
    }
  };

  // Function to update filter dropdown options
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

  // Handler for changes in rows per page
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getOfferList(1, perPageNum);
  };

  // Handler for page changes in pagination
  const handlePageChange = (pageNum) => {
    getOfferList(pageNum, perPage);
  };

  // Render a message if the user is not authorized to view the tab
  if (!userData?.show_infohub_tab) {
    return (
      <div className="max-w-[360px] mx-auto mt-[150px] mb-[150px] rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
        This tab is accessible only when your Network Status is either
        ‘Integration in Progress’, ‘Advanced Stage of Integration’ or ‘Live on
        Network’. You can check your network status from Profile &gt;&gt; Manage
        Profile section.
      </div>
    );
  }
  return (
    <>
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container overflow-visible">
          <div className="flex flex-wrap pb-1 justify-between gap-1 font-bold text-xl text-colorLightBlack">
            Offers
          </div>
          <div className="rounded-[20px] px-12p py-24p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
            <SearchBar
              setSearchpaylod={setSearchpayload}
              isSubmitted={isSubmitted}
              setIsSubmitted={setIsSubmitted}
              resetFilterData={() => updateFilterDropdownOptions({}, true)}
            />

            <div className="mt-24p flex justify-between items-center text-base text-colorLightBlack pb-1 flex-wrap">
              <div className="font-bold">List of Entity</div>
              <div className="relative">
                <div
                  onClick={() => openFilterPopup()}
                  className="rounded-[4px] font-bold  border border-colorDarkGrey/20 md:min-w-[87px] flex justify-between items-center px-10p text-sm cursor-pointer h-36p"
                >
                  <FilterIcon width="18" height="18" />
                  <span className="hidden md:inline-flex">Filter</span>
                  {filterCount > 0 && (
                    <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                      {filterCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <InfoHubOffer>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                pagination={true}
                paginationServer={true}
                paginationPerPage={perPage}
                totalPages={totalPages}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
                className="info-hub-offer border border-colorGreyLight rounded-lg"
              />
            </InfoHubOffer>
          </div>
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
    </>
  );
};

export default InfoHub;
