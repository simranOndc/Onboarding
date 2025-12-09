import { useEffect, useState } from "react";
import { BIListBox, ServiceProviderBox } from "./styled";
import SearchField from "../../../common/FormsFields/SearchField";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import FilterIcon from "../../../common/icons/FilterIcon";
import ToggleRadio from "../../../common/toggleRadio";
import SubmitBtn from "../../../common/submitBtn";

const ListBusinessCreatePlan = ({
  setShowAddConfig,
  tableHead,
  tableBody,
  setSearchKey,
  getListData,
  perPage,
  setPerPage,
  totalPages,
  filterCount,
  setFilterPopup = () => {},
  setIsDisabled,
  isDisabled,
  expandableRowsComponent,
  expandableRowExpanded,
}) => {
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [tableWidth, setTableWidth] = useState();

  // Effect to dynamically adjust table width
  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      setTableWidth(tableWidthX);
    }
  }, [tableWidth]);

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async () => {
    let payload = { page_number: 1, page_size: 5 };
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }
    const res = await apiCallPost(
      URLS.GET_SUBMIT_INTEREST_LIST,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.role_name,
          searchY: item.category_name,
          searchZ: item.transaction_type_name,
          searchU: item.api_version_name,
          searchV: item.onboarding_stage_text,
          searchS: item.organisation_interest_id,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getListData(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getListData(pageNum, perPage);
  };

  return (
    <BIListBox
      className={`right-sidebar rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite`}
    >
      <div className="flex justify-between flex-wrap">
        <div className="overflow-x-auto overflow-y-hidden hide-scrollbar mb-[12px] lg:mb-0">
          <SubmitBtn
            onClickFunc={() => setShowAddConfig(true)}
            className="button-outline"
            name="Add New Business Profile"
          />
        </div>
        <div className="flex flex-wrap">
          <div className="mb-24p items-center">
            <ToggleRadio
              setIsToggle={setIsDisabled}
              isToggle={isDisabled}
              title="Show only Disabled"
            />
          </div>
          <div className="mb-24p ml-[10px]">
            <SearchField
              label="Search here... "
              setSearchKey={setSearchKey}
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
              autoCompleteOptions={autoCompleteOptions}
            />
          </div>
          <div
            onClick={setFilterPopup}
            className="relative ml-[10px] max-sm:mb-2 rounded-[4px] border border-colorDarkGrey/20 min-w-[40px] flex justify-between items-center px-8p text-sm cursor-pointer h-44p"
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
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <ServiceProviderBox tableWidth={tableWidth}>
            <TableCrud
              className="serviceProviderList"
              tHead={tableHead}
              tBody={tableBody}
              pagination={true}
              paginationServer
              paginationPerPage={perPage}
              totalPages={totalPages}
              onChangeRowsPerPage={handlePerRowsChange}
              onChangePage={handlePageChange}
              expandableRows
              expandableRowsComponent={expandableRowsComponent}
              expandableRowExpanded={expandableRowExpanded}
            />
          </ServiceProviderBox>
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No business profile available
            </div>
            Please add to see business profile here
          </div>
        )}
      </div>
    </BIListBox>
  );
};

export default ListBusinessCreatePlan;
