import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { apiCallPost } from "../../utils/api";
import { getStagingColor } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import DateInput from "../FormsFields/DateInput/DateInput";
import DropdownInput from "../FormsFields/DropdownInput";
import NOListing from "./NOListing";
import { tailwindClass } from "./tailwindClasses";

const initFilter = {
  dateRange: null,
  fromDate: null,
  toDate: null,
}; // Initial filter data
// Component to display NO Table
const NOTable = ({ selectedUser }) => {
  const [meta, setMeta] = useState([]); // State for metadata
  const [noListingData, setNoListingData] = useState([]); // State for listing data
  const [filterData, setFilterData] = useState(initFilter); // State for filter data
  const [subsId, setSubsId] = useState(
    selectedUser?.betaprod_subscriber_id?.[0]?.split(",")[0] // State for subscriber ID
  );

  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Redux state for user data

  // Destructuring Tailwind classes from tailwindClass object
  const {
    content_box,
    box_inner,
    box_text_1,
    box_text_2,
    box_text_4,
    box_text_5,
    box_text_3,
    grey_box,
    grey_box_inner,
    grey_box_drop_1,
    grey_box_drop_2,
    grey_box_status,
    grey_box_status_1,
    grey_box_date,
  } = tailwindClass;

  // useEffect to get metadata and listing data on component mount
  useEffect(() => {
    getMetaData();
  }, []);

  // useEffect to get listing data on subsId and filterData change
  useEffect(() => {
    getViewListing();
  }, [subsId, filterData]);

  // Function to fetch metadata
  const getMetaData = async (dataSubsID) => {
    const payload = {
      subscriber_id: dataSubsID || subsId,
      role_id: selectedUser?.role_id,
      category_id: selectedUser?.category_id,
    };
    const data = await apiCallPost(
      URLS.NO_SUBSCRIBER_OPTION,
      payload,
      true,
      false
    );
    if (data.data.status === "success") {
      setMeta(data.data?.data);
    }
  };

  // Function to fetch listing data
  const getViewListing = async () => {
    const APIURL = userData.is_admin ? URLS.NO_LISTING : URLS.NP_NO_LISTING;
    const payload = {
      subscriber_id: subsId,
      role_id: selectedUser?.role_id,
      category_id: selectedUser?.category_id,
      onboarding_stage: selectedUser?.onboarding_stage,
      organisation_interest_id: selectedUser?.organisation_interest_id,
      filter: filterData,
    };
    const data = await apiCallPost(APIURL, payload, true, false);
    if (data.data.status === "success") {
      setNoListingData(data.data?.data);
    }
  };

  // Handler for date change
  const handleDateChange = (val, field) => {
    let _temp = { ...filterData };
    _temp[field] = val;
    if (field === "fromDate") {
      _temp.toDate = null;
    }
    setFilterData(_temp);
  };

  // Handler for subscriber ID change
  const subsIdHandler = (data) => {
    setSubsId(data);
    getMetaData(data);
  };

  return (
    <>
      <div className={`${content_box}`}>
        <div className={box_inner}>
          <div className={box_text_1}>
            <span className={box_text_2}>Role:</span>
            <span className={box_text_3}>{selectedUser?.role_name}</span>
          </div>
          <div className={box_text_1}>
            <span className={box_text_2}>Domain:</span>
            <span className={box_text_3}>{selectedUser?.category_name}</span>
          </div>
          <div className={box_text_1}>
            <span className={box_text_4}>Transaction Type:</span>
            <span className={box_text_5}>{selectedUser?.transaction_type}</span>
          </div>
          <div className={box_text_1}>
            <span className={box_text_2}>API:</span>
            <span className={box_text_3}>{selectedUser?.api_version}</span>
          </div>
        </div>
        <div className="my-4p">
          <span
            className={getStagingColor(selectedUser?.onboarding_stage_text)}
          >
            {selectedUser?.onboarding_stage_text}
          </span>
        </div>
      </div>

      <div className={grey_box}>
        <div className={grey_box_inner}>
          <div className={box_text_1}>
            <span className={box_text_2}>Subscriber Id:</span>
            <div className={grey_box_drop_1}>
              <select
                className={grey_box_drop_2}
                onClick={(e) => subsIdHandler(e.target.value)}
              >
                {selectedUser?.betaprod_subscriber_id?.[0]
                  ?.split(",")
                  ?.map((item, i) => {
                    return <option key={i}>{item}</option>;
                  })}
              </select>
            </div>
          </div>
          <div className={box_text_1}>
            <span className={box_text_2}>Domain with Name:</span>
            {(noListingData?.childCategoryArray || [])?.map((item, index) => {
              return (
                <span key={index} className={box_text_3 + " mr-[10px]"}>
                  {item?.categoryName + ","}
                </span>
              );
            })}
          </div>
        </div>
        <div className={grey_box_status}>
          <span className={grey_box_status_1}>Submission Status:</span>
          {noListingData?.submittedStatus ? (
            <span
              className={`capitalize ${getStagingColor(
                noListingData?.submittedStatus
              )}`}
            >
              {noListingData?.submittedStatus?.toLowerCase()}
            </span>
          ) : (
            "-"
          )}
        </div>
      </div>
      <div className="relative z-[999]">
        {selectedUser?.onboarding_stage === 4 ? (
          <div className={grey_box_date}>
            <DropdownInput
              title={"Date Range"}
              value={filterData?.dateRange}
              name="dateRange"
              onChange={(val) => handleDateChange(val, "dateRange")}
              options={meta}
              className="dropdown-h-36 max-w-[320px] w-full"
              placeholder={" "}
              validateSelf={false}
              required={false}
              label="Date Range"
              isDisabled={false}
            />
          </div>
        ) : (
          <div className="flex flex-wrap gap-1 justify-end mb-24p">
            <DateInput
              name="From Date"
              passDateToComponent={(date) => {
                handleDateChange(date, "fromDate");
              }}
              selectedDate={filterData?.fromDate || null}
              classParent="w-full sm:max-w-[200px] md:max-w-[300px]"
              disabled={false}
              dateFormat="dd/MM/yyyy"
            />
            <DateInput
              name="To Date"
              passDateToComponent={(date) => {
                handleDateChange(date, "toDate");
              }}
              selectedDate={filterData?.toDate || null}
              classParent="w-full sm:max-w-[200px] md:max-w-[300px]"
              minDate={filterData?.fromDate ? filterData?.fromDate : new Date()}
              disabled={false}
              dateFormat="dd/MM/yyyy"
            />
          </div>
        )}
      </div>
      <NOListing
        noListingData={noListingData}
        isAdvanceTable={selectedUser?.onboarding_stage === 4 ? false : true}
      />
    </>
  );
};

export default NOTable;
