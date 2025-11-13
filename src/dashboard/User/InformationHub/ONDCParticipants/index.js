import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import FilterPopup from "../../../../common/FilterPopup";
import FilterIcon from "../../../../common/icons/FilterIcon";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import ParticipantsDetails from "../../ParticipantsDetails";
import SearchBar from "./SearchBar";
import ViewList from "./ViewList";
import { NpsParticipantList } from "./styled";
import { inputsJSON } from "./utils ";

const ONDCParticipants = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [npListData, setNPListData] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [searchPayload, setSearchPayload] = useState("");
  const [isViewData, setIsViewData] = useState(false);
  const [viewData, setViewData] = useState([]);
  const [title, setTitle] = useState("");
  const [singleEntity, setSingleEntity] = useState({});
  const [isShowDetails, setIsShowDetails] = useState(false);
  const [perPage, setPerPage] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState("");

  const userData = useSelector((state) => state?.userDetails?.user); // User data from Redux store

  // Fetch participant list when search or filters change
  useEffect(() => {
    if (isSubmitted) {
      getNPList();
    }
  }, [searchPayload, filtersPayload]);

  // Update table rendering when data changes
  useEffect(() => {
    if (npListData) {
      tableRendrer(npListData);
    }
  }, [npListData, singleEntity]);

  // Fetch participant list from API
  const getNPList = async (
    page = pageNumber,
    perPageNum = perPage,
    searchpayload = searchPayload,
    filters = filtersPayload
  ) => {
    const payload = {
      ...searchpayload,
      filters,
      page_number: page,
      page_size: perPageNum,
    };
    const data = await apiCallPost(URLS.OUR_PARTICIPANT_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setNPListData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  // Handle selection of details
  const selectedDetails = (item) => {
    setIsShowDetails(true);
    setSingleEntity(item);
    document.body.classList.remove("overflow-hidden");
  };

  // Render table columns based on data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.userHeader ? dataSet?.userHeader : [];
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
        selector: (data, index) =>
          item.key == "network_status_text"
            ? data[item.key]
            : contentRenderer(data, item, index),
        cell: (data, index) => contentRenderer(data, item, index),
        sortable: item.key == "network_status_text" ? true : false,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <span
          onClick={() => selectedDetails(singleItem)}
          className="border-[1.5px] cursor-pointer border-colorDarkBlue text-center rounded-[4px] block w-[60px] h-32p text-colorDarkBlue text-sm font-bold px-4p py-[5px] mx-auto"
        >
          View
        </span>
      ),
    });

    setTableHead(column);
  };

  // Render content based on data and item key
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
          <p>Name: {data[item.key]?.name}</p>
          <p>Website: {data[item.key]?.website}</p>
        </div>
      );
    } else if (item.key === "categories") {
      let tempData = [];
      let charLength = "";
      data[item.key]?.forEach((item) => {
        charLength += item.parent_category_name;
        tempData.push({
          id: item.p_id,
          parentName: item.parent_category_name,
          childData: item.child.map((xItem) => {
            charLength += xItem.name;
            return { id: xItem.category_id, childName: xItem.name };
          }),
        });
      });
      return (
        <div>
          <div>{data[item.key][0]?.parent_category_name}</div>
          <div className="ml-[7px]">
            {data[item.key][0]?.child?.slice(0, 2)?.map((item) => {
              return (
                <>
                  <div key={item.category_id}>{"- " + item.name}</div>{" "}
                </>
              );
            })}
          </div>
          {charLength?.length > 30 && (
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
    } else if (item.key === "roles") {
      let tempData = [];
      data[item.key]?.forEach((item) => {
        tempData.push({ id: item.role_id, parentName: item.role_name });
      });
      return (
        <div>
          {data[item.key].slice(0, 2)?.map((item) => {
            return <div key={item.role_id}>{item.role_name}</div>;
          })}
          {data[item.key]?.length > 2 && (
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewData(tempData);
                setIsViewData(true);
                setTitle("Roles");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (item.key === "area_of_operations") {
      if (Array.isArray(data[item.key])) {
        let tempData = [];
        let charLength = "";
        data[item.key]?.forEach((item) => {
          charLength += item.state.state_name;
          tempData.push({
            id: item.state.id,
            parentName: item.state.state_name,
            childData: item.cities.map((xItem) => {
              charLength += xItem.name;
              return { id: xItem.id, childName: xItem.name };
            }),
          });
        });
        return (
          <>
            {!isEmpty(data[item.key]) ? (
              <div>
                {data[item.key]?.slice(0, 1)?.map((item) => {
                  return (
                    <>
                      <div key={item.state.id}>{item.state.state_name}</div>
                      {item.cities.slice(0, 2)?.map((xItem) => {
                        return (
                          <div className="ml-[8px]" key={xItem.id}>
                            {"- " + xItem.name}
                          </div>
                        );
                      })}
                    </>
                  );
                })}
                {charLength?.length > 30 && (
                  <div
                    className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
                    onClick={() => {
                      setViewData(tempData);
                      setIsViewData(true);
                      setTitle("Area of Operations");
                    }}
                  >
                    View More
                  </div>
                )}
              </div>
            ) : (
              "-"
            )}
          </>
        );
      } else if (data[item.key] === "All States and Cities") {
        return data[item.key];
      }
    } else {
      return data[item.key];
    }
  };

  // Open the filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  // Fetch filter metadata on component mount
  useEffect(() => {
    getFilterMetaData();
  }, []);

  // Fetch filter metadata from API
  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.OUR_PARTICIPANT_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      updateFilterDropdownOptions(data, false);
    }
  };

  // Handle rows per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getNPList(1, perPageNum);
  };

  // Handle page number change
  const handlePageChange = (pageNum) => {
    setPageNumber(pageNum);
    getNPList(pageNum, perPage);
  };

  // Update filter dropdown options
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

  // Display message if user does not have access to the tab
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
      <div className={`body-bg-gray pb-2 pt-24p ${isShowDetails && "hidden"}`}>
        <div className="container overflow-visible">
          <div className="flex flex-wrap pb-1 justify-between gap-1">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              ONDC Participants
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
                  <NpsParticipantList>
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
                      className="nps-profile-table border border-colorGreyLight rounded-lg"
                    />
                  </NpsParticipantList>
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
      </div>

      {isShowDetails && (
        <ParticipantsDetails
          setIsShowDetails={setIsShowDetails}
          singleEntity={singleEntity}
        />
      )}
    </>
  );
};

export default ONDCParticipants;
