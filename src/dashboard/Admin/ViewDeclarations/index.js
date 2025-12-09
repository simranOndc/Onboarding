import axios from "axios";
import { saveAs } from "file-saver";
import { useEffect, useState } from "react";
import FilterPopup from "../../../common/FilterPopup";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import Breadcrum from "../../../common/breadCrum";
import DownloadIcons from "../../../common/icons/DownloadIcons";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import CommonPopup from "../../../common/popup";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import {
  getCurrentPageRecords,
  getStagingColor,
  isEmpty,
  MAX_FILE_NUMBER,
} from "../../../utils/common";
import { getCookie } from "../../../utils/cookies";
import { URLS } from "../../../utils/endpoints";
import SearchBar from "./SearchBar";
import { ViewDeclarationStyled } from "./styled";
import { inputsJSON } from "./utils ";
import ViewList from "./ViewList";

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
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRecords, setCurrentRecords] = useState([]);
  const [allChecked, setAllChecked] = useState(false);
  const [allListId, setAllListId] = useState({});
  const [perPageList, setPerPageList] = useState(10);
  const [totalDocs, setTotalDocs] = useState(0);
  const [isViewData, setIsViewData] = useState(false);
  const [viewData, setViewData] = useState([]);
  const [title, setTitle] = useState("");
  const [totalPages, setTotalPages] = useState("");

  // Trigger API call to get the list of NPs when search or filters change
  useEffect(() => {
    if (isSubmitted) {
      setAllListId({});
      getNPList();
    }
  }, [searchPayload, filtersPayload]);

  const checkHandler = (organisationId, checked = false, data = []) => {
    if (organisationId == currentPage) {
      let initialCheckedId = {};
      let _data = JSON.parse(JSON.stringify(data));
      if (checked) {
        _data?.forEach(
          (item) => (initialCheckedId[item?.organisation_interest_id] = true)
        );
      } else {
        _data?.forEach(
          (item) => (initialCheckedId[item?.organisation_interest_id] = false)
        );
      }

      setAllListId({ ...allListId, ...initialCheckedId });
      setAllChecked({ ...allChecked, [currentPage]: checked });
    } else if (allListId[organisationId]) {
      setAllChecked({ ...allChecked, [currentPage]: false });
      setAllListId({
        ...allListId,
        [organisationId]: false,
      });
    } else if (!allListId[organisationId]) {
      setAllChecked({ ...allChecked, [currentPage]: false });
      setAllListId({
        ...allListId,
        [organisationId]: true,
      });
    }
  };
  // Update table with NP list data when received
  useEffect(() => {
    if (npListData) {
      const _current = getCurrentPageRecords(
        npListData?.list,
        currentPage,
        perPageList
      );
      tableRendrer(npListData, _current);
      setCurrentRecords(_current);
    }
  }, [npListData, allListId, perPageList]);

  useEffect(() => {
    if (!isEmpty(currentRecords)) {
      let calculateLength = 0;
      currentRecords?.forEach((item) => {
        let organisationId = item?.organisation_interest_id;
        if (allListId[organisationId]) {
          calculateLength++;
        }
      });
      if (
        !isEmpty(currentRecords) &&
        calculateLength == currentRecords.length
      ) {
        setAllChecked({ ...allChecked, [currentPage]: true });
      } else {
        setAllChecked({ ...allChecked, [currentPage]: false });
      }
    }
  }, [currentRecords]);

  useEffect(() => {
    tableRendrer(npListData, currentRecords);
  }, [allChecked]);

  // API call to fetch NP list
  const getNPList = async (
    page = currentPage,
    perPageNum = perPageList,
    searchpayload = searchPayload,
    filters = filtersPayload
  ) => {
    const payload = {
      ...searchpayload,
      filters,
      page_number: page,
      page_size: perPageNum,
    };
    const data = await apiCallPost(URLS.ADMIN_NP_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setNPListData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  // Function to render the table with headers and body
  const tableRendrer = async (dataSet, current = currentRecords) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    // Add an index column if not already present
    if (tableHeads[1]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    if (tableHeads[0]?.key !== "select") {
      tableHeads.unshift({
        title: (
          <CheckboxInput
            name="all"
            value={"all"}
            checked={allChecked[currentPage]}
            onChange={(e) =>
              checkHandler(currentPage, e.target.checked, current)
            }
          />
        ),
        key: "select",
      });
    } else {
      tableHeads[0] = {
        title: (
          <CheckboxInput
            name="all"
            value={"all"}
            checked={allChecked[currentPage]}
            onChange={(e) =>
              checkHandler(currentPage, e.target.checked, current)
            }
          />
        ),
        key: "select",
      };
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
    } else if (item.key === "select") {
      let organisationId = data?.organisation_interest_id;
      return (
        <CheckboxInput
          checked={allListId[organisationId]}
          value={organisationId}
          name={organisationId}
          onChange={() => checkHandler(organisationId)}
        />
      );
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
    } else if (item.key === "kyc_documents") {
      return (
        <div className="flex flex-col">
          {data[item.key]?.map((xItem, index) => (
            <div
              key={index}
              className="py-[3px] flex text-sm font-bold text-colorDarkGrey w-[200px]"
            >
              <span className="block overflow-hidden text-ellipsis whitespace-nowrap mr-2p">
                {xItem?.filename}
              </span>
              <a
                href={xItem?.url}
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
    } else if (item.key === "categories") {
      let tempData = [];
      data[item.key]?.forEach((item) => {
        tempData.push({
          id: item.parent_category_id,
          parentName: item.parent_category_name,
          childData: item.child.map((xItem) => {
            return { id: xItem.category_id, childName: xItem.name };
          }),
        });
      });
      return (
        <div>
          {data[item.key]?.slice(0, 2)?.map((xItem, index) => {
            return (
              <div key={index}>
                <div>{xItem?.parent_category_name}</div>
                <div className={`${xItem?.parent_category_name && "ml-[7px]"}`}>
                  {xItem?.child?.map((item) => {
                    return (
                      <div key={item.category_id}>
                        {(xItem?.parent_category_name ? "- " : "") + item.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {data[item.key]?.length > 2 && (
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewData(tempData);
                setIsViewData(true);
                setTitle("Live Domains");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (item.key === "declarations") {
      // Render declarations with external link icon
      if (data[item.key]?.length < 3) {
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

  const handleDownload = async () => {
    setTotalDocs(0);
    let _totalDocs = 0;
    try {
      // Prepare the payload
      let _data = [];
      tableBody?.forEach((item) => {
        let organisationId = item?.organisation_interest_id;
        let _kycDocumnetlink = [];
        let _declarationdocumnetLink = [];
        if (allListId[organisationId]) {
          item?.kyc_documents?.forEach((xItem) =>
            _kycDocumnetlink.push(xItem.url)
          );
          item?.declarations?.forEach((xItem) =>
            _declarationdocumnetLink.push(xItem.file_path)
          );
          let _totalKYC = _kycDocumnetlink.length;
          let _totalDeclaration = _declarationdocumnetLink.length;

          _totalDocs += _totalKYC + _totalDeclaration;

          _data.push({
            OrganisationName: item?.organisation_details?.organisation_name,
            KycDocumnetLink: _kycDocumnetlink,
            DeclarationDocumnetLink: _declarationdocumnetLink,
          });
        }
      });
      setTotalDocs(_totalDocs);
      if (_totalDocs <= MAX_FILE_NUMBER) {
        let payload = { Data: _data };
        // Retrieve token if needed
        const tokenKey = getCookie("token");
        const headers = { Authorization: `Bearer ${tokenKey}` };
        payload.checksum = "JVyHgKULDOErm1jHr9hYqC21r";
        payload.slug = "view-declarations";
        // Make the API call; note responseType is 'blob'
        const response = await axios.post(URLS.ZIP_DOWNLOAD_ADMIN, payload, {
          responseType: "blob",
          headers,
        });
        // Extract filename from Content-Disposition header if available.
        const now = new Date();
        const day = now.getDate().toString().padStart(2, "0");
        const month = now
          .toLocaleString("default", { month: "short" })
          .toLowerCase();
        const year = now.getFullYear();
        const filename = `document_${day}_${month}_${year}.zip`;

        // Use FileSaver to trigger the download.
        saveAs(response.data, filename);
      }
    } catch (error) {
      console.error("Failed to download ZIP file:", error);
    }
  };

  const checkEmpty = () => {
    let isEmptyStatus = false;
    isEmptyStatus = currentRecords?.some((item) => {
      let organisationId = item?.organisation_interest_id;
      if (allListId[organisationId]) {
        return true;
      }
    });
    return isEmptyStatus;
  };

  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <Breadcrum />
        <div className="flex flex-wrap pb-1 justify-between gap-1">
          <div className="font-bold text-xl leading-30p text-colorLightBlack">
            View Declarations and KYC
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
                  <div className="relative flex items-center justify-center">
                    <span
                      onClick={handleDownload}
                      className={`cursor-pointer text-[#00AEEF] mr-[16px]  ${
                        !checkEmpty() && "disable"
                      }`}
                    >
                      <DownloadIcons className="block" color="#00AEEF" />
                      <span className="ml-[6px] text-[12px] font-bold">
                        Request Documents
                      </span>
                    </span>
                    <div
                      onClick={() => openFilterPopup()}
                      className="rounded-[4px] font-bold  border border-colorDarkGrey/20 flex justify-between items-center px-10p text-sm cursor-pointer h-36p"
                    >
                      <FilterIcon width="18" height="18" />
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
                    paginationServer={true}
                    totalPages={totalPages}
                    onChangeRowsPerPage={(perPage) => {
                      setPerPageList(perPage);
                      getNPList(1, perPageList);
                    }}
                    paginationPerPage={perPageList}
                    onChangePage={(page) => {
                      setCurrentPage(page);
                      getNPList(page, perPageList);
                      setCurrentRecords(
                        getCurrentPageRecords(tableBody, page, perPageList)
                      );
                    }} // Get the current page
                    className="view-dec-style border border-colorGreyLight rounded-lg"
                  />
                </ViewDeclarationStyled>{" "}
              </>
            )}
          </div>
        </div>
      </div>

      {isViewData && (
        <ViewList
          title={title}
          setShowInfo={setIsViewData}
          viewListData={viewData}
        />
      )}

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
      {totalDocs > MAX_FILE_NUMBER && (
        <CommonPopup
          title="Maximum limit exceeded"
          setShowInfo={setTotalDocs}
          descriptionClass="justify-center flex"
          submitBtn={true}
          btnOne="Close"
          description={`Your selected organisations have more than ${MAX_FILE_NUMBER} files. Please reduce the number to 20 and try again.`}
        />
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
