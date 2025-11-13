import moment from "moment";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import FilterPopup from "../../../../common/FilterPopup";
import FilterIcon from "../../../../common/icons/FilterIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import SearchBar from "./SearchBar";
import View from "./View";
import ViewList from "./ViewList";
import { NPMerchantList } from "./styled";
import { inputsJSON } from "./utils ";

// Main component for Merchants Participants
const MerchantsPaticipants = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [merchantListData, setMerchantListData] = useState([]); //ok for list
  const [showViewPopUp, setShowViewPopUp] = useState(false); //ok
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);

  const [filterCount, setFilterCount] = useState(0);
  const [filterMeta, setFilterMeta] = useState("");
  const [searchpayload, setSearchpayload] = useState("");
  const [filtersPayload, setFiltersPayload] = useState({});
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const [isViewMoreData, setIsViewMoreData] = useState(false);
  const [viewMoreData, setViewMoreData] = useState([]);
  const [titleView, setTitleView] = useState("");
  const userData = useSelector((state) => state?.userDetails?.user); // User data from Redux store

  const navigate = useNavigate();
  // Fetch merchant list when search payload or filters payload changes
  useEffect(() => {
    getMerchantList();
  }, [searchpayload, filtersPayload]);

  // Render table when merchant list data or selected user changes
  useEffect(() => {
    if (merchantListData) {
      tableRendrer(merchantListData);
    }
  }, [merchantListData, selectedUser]);

  // Function to fetch merchant list from the API
  const getMerchantList = async (
    page = 1,
    perPage = 20,
    filters = filtersPayload
  ) => {
    const payload = {
      ...searchpayload,
      filters: filters,
      page_number: page,
      page_size: perPage,
    };
    const data = await apiCallPost(URLS.ADMIN_NP_MERCHANTLIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setMerchantListData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  // Function to render table columns and rows
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.Listheader ? dataSet?.Listheader : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => contentRenderer(data, item),
        sortable:
          item.key == "category_name" || item.key == "area_of_operation"
            ? false
            : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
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

  // Function to render table cell content based on item key
  const contentRenderer = (data, item) => {
    if (item.key == "created_at" || item.key == "endDate") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item?.key === "category_name") {
      let tempData = [];
      let charLength = "";
      data[item.key]?.forEach((item, index) => {
        charLength += item.label;
        tempData.push({
          id: index,
          parentName: item.label,
          childData: item?.options?.map((xItem, index) => {
            charLength += xItem.label;
            return { id: index, childName: xItem.label };
          }),
        });
      });

      return (
        <div>
          {(
            (charLength?.length < 30
              ? data[item?.key]
              : data[item?.key].slice(0, 1)) || []
          ).map((list, index) => {
            return (
              <div key={index}>
                <p> {list?.label}</p>
                <ul>
                  {list?.options?.slice(0, 2)?.map((option, index) => (
                    <li key={index} className="ml-[4px]">
                      {"- " + option?.label}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {charLength?.length > 30 && (
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewMoreData(tempData);
                setIsViewMoreData(true);
                setTitleView("List");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (
      item?.key === "area_of_operation" &&
      Array.isArray(data[item.key])
    ) {
      let tempData = [];
      let charLength = "";
      data[item.key]?.forEach((item, index) => {
        charLength += item?.state?.state_name;
        tempData.push({
          id: index,
          parentName: item?.state?.state_name,
          childData: item?.cities?.map((xItem, index) => {
            charLength += xItem.name;
            return { id: index, childName: xItem.name };
          }),
        });
      });

      return (
        <div>
          {(
            (charLength?.length < 30
              ? data[item?.key]
              : data[item?.key]?.slice(0, 1)) || []
          ).map((list, index) => {
            return (
              <div key={index}>
                <p> {list?.state?.state_name}</p>
                <ul>
                  {list?.cities?.slice(0, 2)?.map((citie, index) => (
                    <li key={index} className="ml-[4px]">
                      {"- " + citie?.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {charLength?.length > 30 && (
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewMoreData(tempData);
                setIsViewMoreData(true);
                setTitleView("City");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else {
      return data[item.key];
    }
  };

  // Function to open view popup with selected user data
  const OpenViewPopup = async (data) => {
    let payload = {
      merchant_user_id: data["reference_id"],
    };
    setSelectedUser(data);
    setShowViewPopUp(true);
    await apiCallPost(
      URLS.ADMIN_NP_MERCHANTPROFILE_COUNT,
      payload,
      true,
      false
    );
  };

  // Function to open filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  // FOR FILTER META DATA required
  useEffect(() => {
    getFilterMetaData();
  }, []);

  // Function to fetch filter metadata from the API
  const getFilterMetaData = async (state = []) => {
    let payload = {
      states: state,
    };
    const response = await apiCallPost(URLS.NP_MERCHENT_META, payload, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      setFilterMeta(data);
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

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getMerchantList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getMerchantList(pageNum, perPage);
  };

  if (!userData?.isMerchantParticipant) {
    navigate("/404"); // Will not show this page if there is no MSN
  }
  if (!userData?.show_infohub_tab_seller) {
    return (
      <div className="max-w-[360px] mx-auto mt-[150px] mb-[150px] rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
        This tab is accessible only when your Network Status is either ‘Advanced
        Stage of Integration’ or ‘Live’. You can check your network
        status from Profile &gt;&gt; Manage Profile section.
      </div>
    );
  }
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
            Sellers who want to join
          </div>
          <div className="rounded-[20px] px-12p py-24p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
            <SearchBar
              setSearchpaylod={setSearchpayload}
              getFilterMetaData={getFilterMetaData}
              filterMeta={filterMeta} // this is for meta
            />

            <div className="mt-24p flex justify-between items-center text-base text-colorLightBlack pb-1 flex-wrap">
              <div className="font-bold">List of Merchants</div>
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
            <NPMerchantList>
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
                className="np-merch-list border border-colorGreyLight rounded-lg"
              />
            </NPMerchantList>
          </div>
        </div>
      </div>

      {showViewPopUp && (
        <View setShowViewPopUp={setShowViewPopUp} selectedUser={selectedUser} />
      )}

      {filterPopup ? (
        <FilterPopup
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          depandentPopup={true}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
        />
      ) : (
        ""
      )}

      {isViewMoreData && (
        <ViewList
          title={titleView}
          setShowInfo={setIsViewMoreData}
          viewListData={viewMoreData}
        />
      )}
    </>
  );
};

export default MerchantsPaticipants;
