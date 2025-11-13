import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import SearchField from "../../../common/FormsFields/SearchField";
import BackIcon from "../../../common/icons/BackIcon";
import ToggleRadio from "../../../common/toggleRadio";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import WebinarTable from "./WebinarTable";

const BookWebinar = () => {
  const [tableData, setTableData] = useState([]);
  const [isToggle, setIsToggle] = useState(false);
  const [count, setCount] = useState(0);
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const navigate = useNavigate();
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const initialState = {
    startDate: null,
    endDate: null,
    search: searchKey || "",
    isNew: isToggle,
  };
  const [filterData, setFilterData] = useState(initialState);

  useEffect(() => {
    if (count > 1 || (filterData?.startDate && filterData?.endDate)) {
      getListing();
    }
  }, [filterData]);

  useEffect(() => {
    getListing();
  }, [isToggle]);

  const getListing = async () => {
    let payloadDate = [];
    let payload = { isNew: isToggle };
    if (filterData?.startDate) {
      let startDateValue = moment(filterData?.startDate).format("YYYY-MM-DD");
      payloadDate.push(startDateValue);
    }
    if (filterData?.endDate) {
      let endDateValue = moment(filterData?.endDate).format("YYYY-MM-DD");
      payloadDate.push(endDateValue);
    }
    payload.date = payloadDate;
    if (searchKey) {
      payload = { ...payload, isNew: isToggle, search: searchKey };
    }
    const data = await apiCallPost(
      URLS.NP_WEBINAR_LISTING,
      payloadDate.length === 2 ? payload : initialState
    );
    if (data?.data?.status === "success") {
      setTableData(data?.data?.data);
    }
  };

  const changeHandler = (name, value) => {
    if (value.getTime() === 0 && name === "startDate") {
      setCount(2);
      setFilterData({
        [name]: null,
        endDate: null,
      });
    } else if (name === "startDate") {
      setCount(1);
      setFilterData({
        [name]: value,
        endDate: null,
      });
    } else if (value.getTime() === 0 && name === "endDate") {
      setCount(1);
      setFilterData({
        ...filterData,
        [name]: null,
      });
    } else {
      setCount(1);
      setFilterData({
        ...filterData,
        [name]: value,
      });
    }
  };

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.NP_WEBINAR_LISTING,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.title,
          searchY: item.type,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="flex items-center justify-between gap-1 mb-1">
          <div className="font-bold text-xl leading-30p text-colorLightBlack flex items-center justify-center">
            <span
              onClick={() => navigate(-1)}
              className="cursor-pointer mr-8p flex items-center justify-center"
            >
              <BackIcon />
            </span>{" "}
            Book Webinar
          </div>
        </div>

        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1 min-h-[400px]">
          <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
            <div className="font-bold block text-md text-colorLightBlack ">
              Upcoming Webinar List
            </div>
            <div className="flex relative w-full md:w-auto">
              <div className="flex flex-wrap items-start md:flex-row relative w-full md:w-auto gap-1">
                <ToggleRadio
                  setIsToggle={setIsToggle}
                  isToggle={isToggle}
                  title="New Webinars Only"
                />
                <div className="w-full md:w-[200px]">
                  <DateInput
                    name="Enter Start Date"
                    passDateToComponent={(date) => {
                      changeHandler("startDate", date);
                    }}
                    selectedDate={filterData.startDate}
                    classParent="date-h-36"
                    dateFormat="dd/MM/yyyy"
                    minDate={new Date()}
                  />
                </div>
                <div className="w-full md:w-[200px]">
                  <DateInput
                    name="Enter End Date"
                    passDateToComponent={(date) => {
                      changeHandler("endDate", date);
                    }}
                    selectedDate={filterData.endDate}
                    classParent="date-h-36"
                    dateFormat="dd/MM/yyyy"
                    minDate={new Date(filterData.startDate)}
                  />
                </div>
                <div className="w-full md:w-auto">
                  <SearchField
                    label="Search here... "
                    className="input-h-36"
                    setSearchKey={setSearchKey}
                    debouncedQuery={debouncedQuery}
                    setDebouncedQuery={setDebouncedQuery}
                    autoCompleteOptions={autoCompleteOptions}
                  />
                </div>
              </div>
            </div>
          </div>

          <WebinarTable
            tableData={tableData}
            getListing={getListing}
            debouncedQuery={searchKey}
          />
        </div>
      </div>
    </div>
  );
};

export default BookWebinar;
