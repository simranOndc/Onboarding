import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CreateWebinarPopup from "./CreateWebinarPopup";
import WebinarTable from "./WebinarTable";
import { initialWebinar } from "./constant";

const ManageWebinar = () => {
  const [isCreateWebinarPopup, setIsCreateWebinarPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [metaData, setMetaData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState();
  const [tableData, setTableData] = useState([]);
  const [webinarData, setWebinarData] = useState(initialWebinar);
  const [count, setCount] = useState(0);
  // for search
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const initialState = {
    startDate: null,
    endDate: null,
    search: searchKey || "",
  };
  const [filterData, setFilterData] = useState(initialState);
  const [renderDate, setRenderDate] = useState(true);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getMeta();
  }, []);

  useEffect(() => {
    if (count > 1 || (filterData?.startDate && filterData?.endDate)) {
      getListing();
    }
  }, [filterData]);

  const resetData = () => {
    setWebinarData(initialWebinar);
    setSelectedUser({});
  };

  const getMeta = async () => {
    const data = await apiCallPost(URLS.WEBINAR_META, {}, true, false);
    if (data?.data?.status === "success") {
      setMetaData(data?.data?.data);
    }
  };

  const getListing = async () => {
    let payloadDate = [];
    let payload = {};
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
      payload = { ...payload, search: searchKey };
    }
    const data = await apiCallPost(
      URLS.WEBINAR_LISTING,
      payloadDate.length === 2 ? payload : initialState
    );
    if (data?.data?.status === "success") {
      setTableData(data?.data?.data);
    }
  };

  const handelCreateWebinarPopup = () => {
    setIsCreateWebinarPopup(!isCreateWebinarPopup);
    if (!isCreateWebinarPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsCreateWebinarPopup(value);
  };

  const changeHandler = (name, value) => {
    if (value.getTime() === 0 && name === "startDate") {
      setCount(2);
      setFilterData({
        [name]: null,
        endDate: null,
      });
      setRenderDate(false);
      setTimeout(() => {
        setRenderDate(true);
      }, 7);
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

    const res = await apiCallPost(URLS.WEBINAR_LISTING, payload, true, false);
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.title,
          searchY: item.type_text,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          Manage Webinar
        </div>
        <SubmitBtn
          type="button"
          className={`button-outline button-small ${
            !getPermission?.can_edit && "disable"
          }`}
          name="Create Webinar"
          onClickFunc={handelCreateWebinarPopup}
        />
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            Webinar Listings
          </div>
          <div className="flex relative w-full md:w-auto">
            <div className="flex flex-wrap items-start md:flex-row relative w-full md:w-auto gap-1">
              <div className="w-full md:w-[200px]">
                {renderDate ? (
                  <DateInput
                    name="Enter Start Date"
                    passDateToComponent={(date) => {
                      changeHandler("startDate", date);
                    }}
                    selectedDate={filterData.startDate}
                    classParent="date-h-36"
                    dateFormat="dd/MM/yyyy"
                  />
                ) : (
                  ""
                )}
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
        {/*----------start tab-------------*/}
        <WebinarTable
          setIsCreateWebinarPopup={setIsCreateWebinarPopup}
          setSelectedUser={setSelectedUser}
          selectedUser={selectedUser}
          tableData={tableData}
          getListing={getListing}
          debouncedQuery={searchKey}
          metaData={metaData}
          resetData={resetData}
        />
        {/*----------end tab -------------*/}
        {isCreateWebinarPopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateWebinarPopup && (
          <CreateWebinarPopup
            setChildToParentValue={setChildToParentValue}
            metaData={metaData}
            setIsCreateWebinarPopup={setIsCreateWebinarPopup}
            selectedUser={selectedUser}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            getListing={getListing}
            setSelectedUser={setSelectedUser}
            webinarData={webinarData}
            setWebinarData={setWebinarData}
            resetData={resetData}
          />
        )}
        {showMsg && (
          <ToastSucessMsg
            msgData={showMsg}
            isSuccess={isSuccess}
            setState={setShowMsg}
          />
        )}
      </div>
    </div>
  );
};

export default ManageWebinar;
