import moment from "moment";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import Breadcrum from "../../../common/breadCrum";
import FilterIcon from "../../../common/icons/FilterIcon";
import TableCrud from "../../../common/tableCrud";
import { getStagingColor } from "../../../utils/common";
import { VerifyCompTable } from "./styled";
import { tailwindClass } from "./tailwindClasses";
import { inputsJSON } from "./utils";

const VerifyCompliancesTable = ({
  tableData,
  debouncedQuery,
  setDebouncedQuery,
  getListing,
  metaData = {},
  totalPages,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState(null);
  const [perPage, setPerPage] = useState(10);
  // for search
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (Object.keys(metaData).length) {
      updateFilterDropdownOptions(metaData);
    }
  }, [metaData]);

  useEffect(() => {
    if (filtersPayload !== null) {
      getListing(filtersPayload);
    }
  }, [filtersPayload]);

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData]);

  const tableRendrer = (data) => {
    const column = [];
    let tableHeaders = data?.header ? data?.header : [];
    let tableList = data?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) =>
          item.key == "compliance_score"
            ? String(data[item.key])
            : data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: true,
      };

      column.push(obj);
    });
    column.push({
      name: "Status",
      selector: (data) => (
        <div className="flex gap-[12px]">
          <div>
            <div className={tailwindClass.redBox}></div>
            <span className={tailwindClass.comp_status_text}>
              {data?.not_compliant}
            </span>
          </div>
          <div>
            <div className={tailwindClass.yellowBox}></div>
            <span className={tailwindClass.comp_status_text}>{data?.due}</span>
          </div>
          <div>
            <div className={tailwindClass.greenBox}></div>
            <span className={tailwindClass.comp_status_text}>
              {data?.compliant}
            </span>
          </div>
        </div>
      ),
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <div
          onClick={() => handleViewCompliance(singleItem)}
          className="cursor-pointer w-[60px] border-[1.5px] border-colorDarkBlue rounded-[4px] text-sm font-bold text-colorDarkBlue text-center p-[5px]"
        >
          View
        </div>
      ),
    });
    setTableHead(column);
  };

  const handleViewCompliance = (selectedUser) => {
    const canView = location?.pathname?.includes("dashboard");
    navigate("/admin/verify-compliances-configuration", {
      state: { ...selectedUser, canView, backUrl: location?.pathname },
    });
  };

  const contentRenderer = (data, item) => {
    if (item?.key === "compliance_score") {
      return (
        <div>
          {data[item.key]}
          {data[item.key] === "N/A" ? "" : "%"}
        </div>
      );
    } else if (item?.key === "updated_at") {
      return <p>{moment(data[item.key]).format("DD/MM/YYYY")}</p>;
    } else if (item?.key === "network_status") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else {
      return data[item.key];
    }
  };

  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      if (input.type === "dropdown") {
        return {
          ...input,
          options: filterMetaData[input?.fetchKey] || [],
          value: reset ? "" : input.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getListing(filtersPayload, 1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getListing(filtersPayload, pageNum, perPage);
  };

  return (
    <>
      <Breadcrum />
      <div className="font-bold text-xl text-colorLightBlack mb-1">
        Compliance Dashboard
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between items-center pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            List Of Network Participants (NP)
          </div>
          <div className="flex relative w-full md:w-auto">
            <div className="flex flex-wrap items-start md:flex-row relative w-full md:w-auto gap-1">
              <div className="w-full md:w-auto">
                <SearchField
                  label="Search here... "
                  className="input-h-36"
                  debouncedQuery={debouncedQuery}
                  setDebouncedQuery={setDebouncedQuery}
                />
              </div>
              <div
                onClick={() => setFilterPopup(true)}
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
        </div>
        <VerifyCompTable>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="verify-comp-table border border-colorGreyLight rounded-lg"
            paginationServer
            paginationPerPage={perPage}
            totalPages={totalPages}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
          />
        </VerifyCompTable>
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
    </>
  );
};

export default VerifyCompliancesTable;
