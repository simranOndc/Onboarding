import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import FilterPopup from "../../../common/FilterPopup";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import SearchBar from "./SearchBar";
import { NpDeclarationStyled } from "./styled";
import { inputsJSON } from "./utils ";

const Declarations = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [declarationList, setDeclarationList] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [searchpayload, setSearchpayload] = useState("");
  const [filtersPayload, setFiltersPayload] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isViewResourceLink, setIsViewResourceLink] = useState(false);
  const [viewResourceLinkData, setViewResourceLinkData] = useState([]);
  const userData = useSelector((state) => state?.userDetails?.user);

  // Fetches listing data whenever search or filter payload changes
  useEffect(() => {
    if (isSubmitted) {
      getListing();
    }
  }, [searchpayload, filtersPayload]);

  // Updates the table whenever the declaration list changes
  useEffect(() => {
    if (declarationList) {
      tableRendrer(declarationList);
    }
  }, [declarationList]);

  // Fetches declaration list from the server
  const getListing = async (filters = filtersPayload) => {
    const payload = { ...searchpayload, filters };
    const data = await apiCallPost(URLS.NP_DECLARATION_LIST, payload);
    if (data.status === 200 && data.data.data) {
      setDeclarationList(data.data.data);
    }
  };

  // Renders the table with the fetched data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable:
          item.key == "transaction_name" ||
          item.key == "declarations" ||
          item.key == "organisation_details" ||
          item.key === "#"
            ? false
            : true,
      };
      column.push(obj);
    });

    setTableHead(column);
  };

  // Renders specific content based on the column type
  const contentRenderer = (data, item, index) => {
    if (item.key == "#") {
      return index + 1 + ".";
    } else if (item.key === "network_status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key === "organisation_details") {
      return (
        <div>
          <p>ID: {data.organisation_details.organisation_id}</p>
          <p>Name: {data.organisation_details.organisation_name}</p>
          <p>Website:{data[item.key]?.website_url}</p>
        </div>
      );
    } else if (item.key === "declarations") {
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

  // Opens the filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  // Fetches metadata for filters on component mount
  useEffect(() => {
    if (isSubmitted) {
      getFilterMetaData();
    }
  }, [isSubmitted]);

  // Fetches filter metadata from the server
  const getFilterMetaData = async () => {
    const response = await apiCallPost(
      URLS.NP_DECLARATION_META,
      {},
      true,
      false
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;

      updateFilterDropdownOptions(data, false);
    }
  };

  // Updates filter dropdown options with the fetched metadata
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

  // If user data does not allow access, show a restricted access message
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
            Declarations
          </div>
          <div className="rounded-[20px] px-12p py-24p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
            <SearchBar
              setSearchpaylod={setSearchpayload}
              isSubmitted={isSubmitted}
              setIsSubmitted={setIsSubmitted}
              resetFilterData={() => updateFilterDropdownOptions({}, true)}
            />
            {isSubmitted && (
              <>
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
                <NpDeclarationStyled>
                  <TableCrud
                    tHead={tableHead}
                    tBody={tableBody}
                    expandableRows={false}
                    pagination={true}
                    className="np-dec-style border border-colorGreyLight rounded-lg"
                  />
                </NpDeclarationStyled>
              </>
            )}
          </div>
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

      {isViewResourceLink && (
        <MultipleResourceLink
          setShowInfo={setIsViewResourceLink}
          viewResourceLinkModel={viewResourceLinkData}
        />
      )}
    </>
  );
};

export default Declarations;
