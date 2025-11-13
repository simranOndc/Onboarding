import React, { useEffect, useState } from "react";
import FilterPopup from "../../../common/FilterPopup";
import Breadcrum from "../../../common/breadCrum";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import SearchBar from "./SearchBar";
import { ViewDeclarationStyled } from "./styled";
import { inputsJSON } from "./utils ";
import MultipleResourceLink from "../../../common/MultipleResourceLink";

const ViewDeclarations = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [npListData, setNPListData] = useState([]); //ok for list
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [searchPayload, setSearchPayload] = useState("");
  const [isViewResourceLink, setIsViewResourceLink] = useState(false);
  const [viewResourceLinkData, setViewResourceLinkData] = useState([]);

  // Trigger API call to get the list of NPs when search or filters change
  useEffect(() => {
    if (isSubmitted) {
      getNPList();
    }
  }, [searchPayload, filtersPayload]);

  // Update table with NP list data when received
  useEffect(() => {
    if (npListData) {
      tableRendrer(npListData);
    }
  }, [npListData]);

  // API call to fetch NP list
  const getNPList = async (
    searchpayload = searchPayload,
    filters = filtersPayload
  ) => {
    const payload = { ...searchpayload, filters };
    const data = await apiCallPost(URLS.ADMIN_NP_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setNPListData(data.data.data);
    }
  };

  // Function to render the table with headers and body
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    // Add an index column if not already present
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable:
          item.key == "api_version" || item.key == "network_status_text"
            ? true
            : false,
      };
      column.push(obj);
    });

    setTableHead(column);
  };

  // Function to render content of each cell in the table
  const contentRenderer = (data, item, index) => {
    if (item.key === "#") {
      return <>{index + 1 + "."}</>;
    } else if (item.key == "network_status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key === "organisation_details") {
      return (
        <div>
          <p>ID: {data[item.key]?.organisation_id}</p>
          <p>Name: {data[item.key]?.organisation_name}</p>
          <p>Website:{data[item.key]?.website_url}</p>
        </div>
      );
    } else if (item.key === "declarations") {
      // Render declarations with external link icon
      if (data[item.key].length < 3) {
        return (
          <div className="flex flex-col">
            {data[item.key]?.map((xItem, index) => (
              <div
                key={index}
                className="py-[3px] flex text-sm font-bold text-colorDarkGrey w-[200px]"
              >
                <span className="block overflow-hidden text-ellipsis whitespace-nowrap mr-2p">
                  {xItem?.title}
                </span>
                <a
                  href={xItem?.file_path}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex max-w-[200px]"
                  title={xItem?.title}
                >
                  <ExternalLinkIcon className="min-w-[20px]" />
                </a>
              </div>
            ))}
          </div>
        );
      } else {
        const _data = data[item.key].slice(0, 3);
        return (
          <div className="flex flex-col">
            {_data?.map((xItem, index) => (
              <div
                key={index}
                className="py-[3px] flex text-sm font-bold text-colorDarkGrey w-[200px]"
              >
                <span className="block overflow-hidden text-ellipsis whitespace-nowrap mr-2p">
                  {xItem?.title}
                </span>
                <a
                  href={xItem?.file_path}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex max-w-[200px]"
                  title={xItem?.title}
                >
                  <ExternalLinkIcon className="min-w-[20px]" />
                </a>
              </div>
            ))}
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewResourceLinkData(data[item.key]);
                setIsViewResourceLink(true);
              }}
            >
              View More
            </div>
          </div>
        );
      }
    } else {
      return data[item.key];
    }
  };

  // Function to open the filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  // Fetch filter metadata when the search is submitted
  useEffect(() => {
    if (isSubmitted) {
      getFilterMetaData();
    }
  }, [isSubmitted]);

  // API call to fetch filter metadata
  const getFilterMetaData = async () => {
    const response = await apiCallPost(
      URLS.ADMIN_DECLARATION_META,
      {},
      true,
      false
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      updateFilterDropdownOptions(data, false);
    }
  };

  // Update filter dropdown options with metadata
  const updateFilterDropdownOptions = (filterMetaDatas = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
      setFiltersPayload({});
    }
    const _filterInputs = filterInputs.map((input) => {
      const options = filterMetaDatas[input?.fetchKey];
      if (input.type === "dropdown") {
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

  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <Breadcrum />
        <div className="flex flex-wrap pb-1 justify-between gap-1">
          <div className="font-bold text-xl leading-30p text-colorLightBlack">
            View Declarations
          </div>
        </div>
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
          <div className="text-base text-colorLightBlack pb-1 flex-wrap">
            <SearchBar
              setSearchPayload={setSearchPayload}
              isSubmitted={isSubmitted}
              setIsSubmitted={setIsSubmitted}
              resetFilterData={() => updateFilterDropdownOptions({}, true)}
            />
            {isSubmitted && (
              <>
                <div className="mt-24p flex justify-between items-center text-base text-colorLightBlack pb-1 flex-wrap">
                  <div className="font-bold">List of NPs</div>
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
                <ViewDeclarationStyled>
                  <TableCrud
                    tHead={tableHead}
                    tBody={tableBody}
                    expandableRows={false}
                    pagination={true}
                    className="view-dec-style border border-colorGreyLight rounded-lg"
                  />
                </ViewDeclarationStyled>{" "}
              </>
            )}
          </div>
        </div>
      </div>

      {isSubmitted && filterPopup ? (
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

      {isViewResourceLink && (
        <MultipleResourceLink
          setShowInfo={setIsViewResourceLink}
          viewResourceLinkModel={viewResourceLinkData}
        />
      )}
    </>
  );
};

export default ViewDeclarations;
