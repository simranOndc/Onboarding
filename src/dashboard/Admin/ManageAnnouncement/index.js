import React, { useContext, useEffect, useState } from "react";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import FilterIcon from "../../../common/icons/FilterIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import AnnouncementTable from "./AnnouncementTable";
import CreateAnnouncementPopup from "./CreateAnnouncementPopup";
import { initialAnnouncement } from "./constant";
import { inputsJSON } from "./utils ";

const ManageAnnouncement = () => {
  const [isCreateAnnouncementPopup, setIsCreateAnnouncementPopup] =
    useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [metaData, setMetaData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState();
  const [tableData, setTableData] = useState([]);
  const [announcementData, setAnnouncementData] = useState(initialAnnouncement);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  // for search
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getMeta();
  }, []);

  useEffect(() => {
    getListing();
  }, [debouncedQuery, filtersPayload]);

  const getMeta = async () => {
    const response = await apiCallPost(URLS.ANNOUNCEMENT_META, {}, true, false);
    if (response?.data?.status === "success") {
      const oldStatus = response?.data?.data?.status;
      const status = oldStatus?.filter((item) => item.value != "2");
      const data = { ...response?.data?.data, status };
      setMetaData(data);
      updateFilterDropdownOptions(data, false);
    }
  };

  const getListing = async (filters = filtersPayload) => {
    let payload = { ...filters, search: debouncedQuery };
    const data = await apiCallPost(URLS.ANNOUNCEMENT_ADMIN_LIST, payload);
    if (data?.data?.status === "success") {
      setTableData(data?.data?.data);
    }
  };

  const resetAnnouncement = () => {
    setAnnouncementData(initialAnnouncement);
    setSelectedUser({});
  };

  const handelCreateAnnouncementPopup = () => {
    setIsCreateAnnouncementPopup(!isCreateAnnouncementPopup);
    if (!isCreateAnnouncementPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsCreateAnnouncementPopup(value);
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

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          Manage Announcements
        </div>
        <SubmitBtn
          type="button"
          className={`button-outline button-small ${
            !getPermission?.can_edit && "disable"
          }`}
          name="Create Announcement"
          onClickFunc={handelCreateAnnouncementPopup}
        />
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack leading-36p mb-1 lg:mb-0">
            Announcement Listings
          </div>
          <div className="flex relative w-full md:w-auto">
            <div className="flex flex-wrap items-start md:flex-row relative w-full md:w-auto gap-1">
              <div className="w-full md:w-auto">
                <SearchField
                  label="Search here... "
                  debouncedQuery={debouncedQuery}
                  setDebouncedQuery={setDebouncedQuery}
                />
              </div>
            </div>
            <div
              onClick={() => openFilterPopup()}
              className="rounded-lg border border-colorDarkGrey/20 ml-12p min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-44p absolute right-0 top-[-64px] md:static"
            >
              <FilterIcon />
              Filter
              {filterCount > 0 && (
                <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                  {filterCount}
                </span>
              )}
            </div>
          </div>
        </div>
        {/*----------start tab-------------*/}
        <AnnouncementTable
          setIsCreateAnnouncementPopup={setIsCreateAnnouncementPopup}
          setSelectedUser={setSelectedUser}
          selectedUser={selectedUser}
          tableData={tableData}
          getListing={getListing}
          debouncedQuery={debouncedQuery}
          metaData={metaData}
          resetAnnouncement={resetAnnouncement}
          announcementData={announcementData}
        />
        {/*----------end tab -------------*/}
        {isCreateAnnouncementPopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateAnnouncementPopup && (
          <CreateAnnouncementPopup
            setChildToParentValue={setChildToParentValue}
            metaData={metaData}
            setIsCreateAnnouncementPopup={setIsCreateAnnouncementPopup}
            selectedUser={selectedUser}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            getListing={getListing}
            setSelectedUser={setSelectedUser}
            resetAnnouncement={resetAnnouncement}
          />
        )}
        {showMsg && (
          <ToastSucessMsg
            msgData={showMsg}
            isSuccess={isSuccess}
            setState={setShowMsg}
          />
        )}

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
    </div>
  );
};

export default ManageAnnouncement;
