import moment from "moment";
import React, { useEffect, useState } from "react";
import FilterPopup from "../../../common/FilterPopup";
import Breadcrum from "../../../common/breadCrum";
import FilterIcon from "../../../common/icons/FilterIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import SearchBar from "./SearchBar";
import View from "./View";
import ViewList from "./ViewList";
import { AdminMerchantList } from "./styled";
import { inputsJSON } from "./utils ";

const ManageMerchantProfile = () => {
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

  useEffect(() => {
    getMerchantList();
  }, [searchpayload, filtersPayload]);

  useEffect(() => {
    if (merchantListData) {
      tableRendrer(merchantListData);
    }
  }, [merchantListData, selectedUser]);

  const getMerchantList = async (
    page = 1,
    perPage = 20,
    filters = filtersPayload
  ) => {
    const payload = {
      ...searchpayload,
      filters: filters,
      pageNumber: page,
      pageSize: perPage,
    };
    const data = await apiCallPost(URLS.ADMIN_MERCHENT_LIST, payload, true);

    if (data.status === 200 && data.data.data) {
      setMerchantListData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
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
        selector: (data) => contentRenderer(data, item),
        sortable:
          item.key == "Domain" || item.key == "AreaOfOperation" ? false : true,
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

  const contentRenderer = (data, item) => {
    if (item.key == "CreatedOn" || item.key == "endDate") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item?.key === "Domain") {
      let tempData = [];
      let charLength = "";
      data[item.key]?.forEach((item, index) => {
        charLength += item?.label;
        tempData.push({
          id: index,
          parentName: item?.label,
          childData: item?.options.map((xItem, index) => {
            charLength += xItem?.label;
            return { id: index, childName: xItem?.label };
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
                    <li key={index} className="list-disc ml-[22px]">
                      {option?.label ? option?.label : "-"}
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
                setTitleView("Domains");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (item?.key === "AreaOfOperation") {
      let tempData = [];
      let charLength = "";
      if (Array.isArray(data[item.key])) {
        data[item.key]?.forEach((item, index) => {
          charLength += item?.statename;
          tempData.push({
            id: index,
            parentName: item?.statename,
            childData: item?.cities?.map((xItem, index) => {
              charLength += xItem?.cityname;
              return { id: index, childName: xItem?.cityname };
            }),
          });
        });
      } else {
        return data[item.key];
      }

      return (
        <div>
          {(
            (charLength < 30
              ? data[item?.key]
              : data[item?.key]?.slice(0, 1)) || []
          ).map((list, index) => {
            return (
              <div key={index}>
                <p> {list?.statename}</p>
                <ul>
                  {list?.cities?.slice(0, 2)?.map((citie, index) => (
                    <li key={index} className="ml-[4px]">
                      {citie?.cityname}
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
                setTitleView("Area Of Operation");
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

  const OpenViewPopup = (data) => {
    setSelectedUser(data);
    setShowViewPopUp(true);
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  //FOR FILTER META DATA required
  useEffect(() => {
    getFilterMetaData();
  }, []);
  const getFilterMetaData = async (state = []) => {
    let payload = {
      states: state,
    };
    const response = await apiCallPost(URLS.NP_MERCHENT_META, payload, true);

    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      setFilterInputs(data);
      setFilterMeta(data); // for search component
      updateFilterDropdownOptions(data, false);
    }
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

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getMerchantList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getMerchantList(pageNum, perPage);
  };

  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <Breadcrum />
        <div className="flex flex-wrap pb-1 justify-between gap-1">
          <div className="font-bold text-xl leading-30p text-colorLightBlack">
            View Merchant
          </div>
        </div>

        {/* start */}
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
          <div className="text-base text-colorLightBlack pb-1 flex-wrap">
            <SearchBar
              setSearchpaylod={setSearchpayload}
              getFilterMetaData={getFilterMetaData} // list calling function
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

            <AdminMerchantList>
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
                className="admin-merch-list border border-colorGreyLight rounded-lg"
              />
            </AdminMerchantList>
          </div>
        </div>

        {/* end */}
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

export default ManageMerchantProfile;
