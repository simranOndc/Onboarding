import moment from "moment";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FilterPopup from "../../../../../common/FilterPopup";
import SearchField from "../../../../../common/FormsFields/SearchField";
import FilterIcon from "../../../../../common/icons/FilterIcon";
import TableCrud from "../../../../../common/tableCrud";
import { apiCallPost } from "../../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";
import { NpProfileTableBox } from "../styled";
import { inputsJSON } from "../utils";

const NpListing = (props) => {
  const { filtersPayload, setFiltersPayload } = props;
  const navigate = useNavigate();
  const [totalPages, setTotalPages] = useState("");
  const [perPage, setPerPage] = useState(20);
  const [searchKey, setSearchKey] = useState(null);
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);

  useEffect(() => {
    if (searchKey) {
      props.getList(1, perPage, searchKey, filtersPayload);
    }
  }, [searchKey]);

  useEffect(() => {
    getMeta();
  }, []);

  const getMeta = async () => {
    const res = await apiCallPost(URLS.VERIFY_INTEGERATION_META, {}, true);
    if (res?.data?.status === "success") {
      const result = res?.data?.data;
      updateFilterDropdownOptions(result, false);
    }
  };

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = { page_number: 1, page_size: 20 };
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }

      const res = await apiCallPost(
        URLS.GET_OBLIGATION_NPLISTING_V2,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item["organisations.organisation_name"],
          };
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  useEffect(() => {
    const column = [];
    props?.npListing?.header?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => {
          if (item.key == "#") {
            return data?.index;
          } else if (item.key == "Pending") {
            return data?.["pending"]?.length;
          } else if (item.key == "Deferred") {
            return data?.deferred.length;
          } else if (item?.key == "statusText") {
            return data[item.key];
          } else {
            return data[item.key];
          }
        },
        cell: (data) => {
          if (item.key == "#") {
            return data?.index;
          } else if (item.key == "Pending") {
            return data?.["pending"]?.length;
          } else if (item.key == "Deferred") {
            return data?.deferred.length;
          } else if (item?.key == "statusText") {
            return (
              <div className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </div>
            );
          } else {
            return data[item.key];
          }
        },

        sortable: item.key == "#" ? false : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (item) => (
        <>
          {
            <button
              className="py-[2px] px-5p lg:py-[5px] lg:px-10p text-xs lg:text-sm font-bold border-colorDarkBlue text-colorDarkBlue border-[2px] rounded-[4px] cursor-pointer min-w-[70px] lg:min-w-[110px]"
              onClick={() => {
                navigate(
                  `/admin/verify-requirement-panel?organisation_interest_id=${item?.organisation_interest_id}&organisation_id=${item?.organisation_id}&interest=${item.organisation_interest_id}`,
                  { state: item }
                );
              }}
            >
              {(item?.onboarding_stage == 4 && item?.deferred?.length == 0) ||
              (item?.onboarding_stage == 2 &&
                item?.pending?.length == 0 &&
                item?.deferred?.length == 0) ||
              (item?.onboarding_stage == 3 &&
                item?.deferred?.length == 0 &&
                item?.pending?.length == 0)
                ? "View"
                : "Verify"}
            </button>
          }
        </>
      ),
    });

    props?.setTableHead(column);
    let dataSet = [];
    props?.npListing?.list?.forEach((data, index) =>
      dataSet.push({
        ...data,
        ["index"]: index + 1,
        ["expectedDate"]: moment(data.expectedDate).format("DD/MM/YYYY"),
      })
    );
    props?.setTableBody(dataSet);
    setTotalPages(props?.npListing?.totalRecords);
  }, [props?.npListing]);

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    props?.getList(1, perPageNum, searchKey, filtersPayload);
  };
  const handlePageChange = (pageNum) => {
    props?.getList(pageNum, perPage, searchKey, filtersPayload);
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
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

  return (
    <>
      <NpProfileTableBox className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mt-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
          <div className="flex flex-col">
            <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-1 md:leading-1.5">
              NP Listing
            </span>
          </div>
          <div className="flex relative w-full md:w-auto">
            <div className="flex flex-col relative w-full md:w-auto">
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
              className="rounded-[4px] border border-colorDarkGrey/20 ml-12p min-w-[40px] flex justify-between items-center px-8p text-sm cursor-pointer h-[36px]"
            >
              <FilterIcon />
              {filterCount > 0 && (
                <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                  {filterCount}
                </span>
              )}
            </div>
          </div>
        </div>
        {/* centralized component code  */}
        {props?.tableBody && (
          <TableCrud
            className="border border-colorGreyLight rounded-lg ad-np-list"
            tHead={props?.tableHead}
            tBody={props?.tableBody}
            pagination={true}
            // if you need pagination from backend side use these keys
            paginationServer={true}
            totalPages={totalPages}
            paginationPerPage={perPage}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
          />
        )}
      </NpProfileTableBox>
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

export default NpListing;
