import React from "react";
import { BIListBox } from "./styled";

// import SearchField from "../../../common/FormsFields/SearchField";
import TableCrud from "../../../common/tableCrud";
// import { apiCallPost } from "../../../utils/api";
// import { isEmpty } from "../../../utils/common";
// import { URLS } from "../../../utils/endpoints";

const ListBusinessCreatePlan = ({
  tableHead,
  tableBody,
  // setSearchKey,
  getListData,
  perPage,
  setPerPage,
  totalPages,
}) => {
  // const [debouncedQuery, setDebouncedQuery] = useState("");
  // const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);

  // useEffect(() => {
  //   if (debouncedQuery?.length > 2) {
  //     getAutoComplete();
  //   }
  // }, [debouncedQuery]);

  // const getAutoComplete = async () => {
  //   let payload = { page_number: 1, page_size: 5 };
  //   if (!isEmpty(debouncedQuery)) {
  //     payload.search = debouncedQuery;
  //   }
  //   const res = await apiCallPost(
  //     URLS.GET_SUBMIT_INTEREST_LIST,
  //     payload,
  //     true,
  //     false
  //   );
  //   if (res?.status === 200 && res?.data?.data) {
  //     let options = [];
  //     res?.data?.data?.list?.map((item) => {
  //       let obj = {
  //         searchX: item.role_name,
  //         searchY: item.category_name,
  //         searchZ: item.transaction_type_name,
  //         searchU: item.api_version_name,
  //         searchV: item.onboarding_stage_text,
  //         searchS: item.organisation_interest_id,
  //       };
  //       options.push(obj);
  //     });
  //     setAutoCompleteOptions(options);
  //   }
  // };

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
        <div className="font-bold text-colorLightBlack text-base mb-24p">
          Configurations list
        </div>
        {/* <div className="mb-24p">
          <SearchField
            label="Search here... "
            setSearchKey={setSearchKey}
            debouncedQuery={debouncedQuery}
            setDebouncedQuery={setDebouncedQuery}
            autoCompleteOptions={autoCompleteOptions}
          />
        </div> */}
      </div>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="BIList"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
            paginationServer
            paginationPerPage={perPage}
            totalPages={totalPages}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
          />
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No configurations available.
            </div>
            Please add to see interest here.
          </div>
        )}
      </div>
    </BIListBox>
  );
};

export default ListBusinessCreatePlan;
