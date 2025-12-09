import moment from "moment";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import DateInput from "../../FormsFields/DateInput/DateInput";
import DropdownInput from "../../FormsFields/DropdownInput";
import { ToastMessages, ToastSucessMsg } from "../../ToastMessages";
import DeleteIconOutline from "../../icons/DeleteIconOutline";
import { EyeCrossSmall } from "../../icons/EyeCross";
import SettingIcon from "../../icons/SettingIcon";
import HiddenNotifPopup from "./HiddenNotifPopup";
import InboxNotification from "./InboxNotification";
import SettingsPopup from "./SettingsPopup";

const pastDateOptions = [
  // Options for past date dropdown
  {
    label: "Last seven days",
    value: "last 7 days",
  },
  {
    label: "Yesterday",
    value: "yesterday",
  },
  {
    label: "Today",
    value: "today",
  },
  { label: "Custom", value: "" },
];

const SETTINGS_POPUP = "settings"; // Constants for setting popup
const HIDDEN_NOTIF_POPUP = "hidden_notif"; // Constants for notification popup

const NotificationInbox = () => {
  // State variables for managing form data and error handling
  const { key } = useLocation();
  const [activePopup, setActivePopup] = useState("");
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [mainListingData, setMainListingData] = useState({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState({});
  const [criticalToggle, setCriticalToggle] = useState(false);
  const [filters, setFilters] = useState({
    pastDate: {
      label: "Last seven days",
      value: "last 7 days",
    },
  });

  const is_admin = useSelector((state) => state?.userDetails?.user?.is_admin) || false; // Check if user is admin

  // Effect to fetch notification list
  useEffect(() => {
    getListing();
  }, [criticalToggle, filters, key]);

  // Function to fetch notification list
  const getListing = async () => {
    const payload = {
      showCriticalOnly: criticalToggle,
      filters: {
        fromDate:
          !filters?.pastDate?.value && filters?.fromDate
            ? moment(filters?.fromDate).format("YYYY-MM-DD")
            : "",
        toDate:
          !filters?.pastDate?.value && filters?.toDate
            ? moment(filters?.toDate).format("YYYY-MM-DD")
            : "",
        pastRecords: filters?.pastDate?.value || "",
      },
    };
    const data = await apiCallPost(
      is_admin ? URLS.ADMIN_NOTIFICATION_LIST : URLS.NP_NOTIFICATION_LIST, // API call to fetch notification list
      payload,
      true
    );
    if (data?.data?.status === "success") {
      setMainListingData(data.data.data); // Setting notification data
    }
  };

  // Function to open popup
  const openPopup = (value) => {
    setActivePopup(value);
  };

  // Function to delete all notifications
  const deleteAll = () => {
    ToastMessages(
      `Are you sure you want to delete selected notifications`,
      "",
      "Delete Notification"
    ).then(async (status) => {
      if (status === true) {
        setSelectedCheckboxes({});
        const arr = Object.keys(selectedCheckboxes).map((key) => +key); // Get selected notification ids
        updateItems(arr, "is_delete");
      }
    });
  };

  // Function to handle critical toggle
  const handleCriticalToggle = () => {
    setCriticalToggle((prv) => !prv);
  };

  // Function to update notification items
  const updateItems = async (id, key, value = true) => {
    const payload = {
      notification_id: id,
      [key]: value,
    };
    const data = await apiCallPost(
      is_admin ? URLS.ADMIN_NOTIFICATION_UPDATE : URLS.NP_NOTIFICATION_UPDATE,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      await getListing();
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
    }
  };

  // Function to close popup
  const closePopup = () => {
    setActivePopup("");
  };

  // Function to handle filters
  const handleFilters = (name, value) => {
    if (name === "pastDate") {
      setFilters({ [name]: value });
    } else if (name === "fromDate") {
      setFilters({ ...filters, [name]: value, toDate: "" });
    } else {
      setFilters({ ...filters, [name]: value });
    }
  };
  return (
    <>
      <div
        className={`${
          is_admin
            ? "admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p"
            : "body-bg-gray pb-2 pt-24p"
        }`}
      >
        <div
          className={`${is_admin ? "w-full" : "container overflow-visible"}`}
        >
          <div className="flex flex-wrap justify-between gap-[10px] lg:gap-1 mb-1">
            <div className="font-bold text-xl text-colorLightBlack">
              Notification
            </div>
            <div className="flex flex-wrap items-center gap-x-1 md:gap-x-20p gap-y-10p">
              {!isEmpty(selectedCheckboxes) && (
                <span
                  className="cursor-pointer text-sm font-bold text-colorDarkGrey flex items-center gap-8p bg-white px-10p py-6p rounded-[4px] border-[1px] border-colorGreyLight"
                  onClick={() => deleteAll()}
                >
                  <DeleteIconOutline /> Delete
                </span>
              )}
              <span
                className="cursor-pointer text-sm font-bold text-colorDarkGrey flex items-center gap-8p "
                onClick={() => openPopup(HIDDEN_NOTIF_POPUP)}
              >
                <EyeCrossSmall /> Hidden Notifications
              </span>
              <span className="border-r border-colorDarkGrey w-[1px] h-[20px]"></span>
              <span
                className="cursor-pointer text-sm font-bold text-colorDarkGrey flex items-center gap-8p"
                onClick={() => openPopup(SETTINGS_POPUP)}
              >
                <SettingIcon /> Settings
              </span>
            </div>
          </div>

          <div className="rounded-[20px] p-12p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
            <div className=" flex flex-wrap justify-between gap-12p mb-1">
              <div className="relative custom-select noti-select">
                <DropdownInput
                  name="pastDate"
                  placeholder=""
                  value={filters?.pastDate}
                  options={pastDateOptions}
                  className=""
                  onChange={(_selectedOption1) => {
                    handleFilters("pastDate", _selectedOption1);
                  }}
                />
              </div>
              <div className=" flex flex-wrap justify-between items-center gap-12p lg:gap-x-24p">
                {is_admin && (
                  <div className="flex items-center gap-8p">
                    <span className="inline-flex bg-colorRed w-[6px] h-[6px] rounded-[50%]"></span>
                    <span>Critical Notifications Only</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={criticalToggle}
                        onChange={() => handleCriticalToggle()}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                )}

                <div
                  className={`${
                    filters?.pastDate?.value && "disable"
                  } flex flex-wrap sm:flex-nowrap w-full md:w-auto md:max-w-[420px] gap-[20px]`}
                >
                  <div className="w-full">
                    <DateInput
                      name="From Date"
                      selectedDate={filters.fromDate}
                      classParent="date-h-36"
                      dateFormat="dd/MM/yyyy"
                      disabled={false}
                      required={false}
                      passDateToComponent={(date) => {
                        handleFilters("fromDate", date);
                      }}
                    />
                  </div>
                  <div className="w-full">
                    <DateInput
                      name="To Date"
                      selectedDate={filters.toDate}
                      classParent="date-h-36"
                      dateFormat="dd/MM/yyyy"
                      minDate={filters.fromDate || ""}
                      disabled={false}
                      required={false}
                      passDateToComponent={(date) => {
                        handleFilters("toDate", date);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <InboxNotification
              mainListingData={mainListingData}
              selectedCheckboxes={selectedCheckboxes}
              setSelectedCheckboxes={setSelectedCheckboxes}
              updateItems={updateItems}
              is_admin={is_admin}
            />
          </div>
        </div>
      </div>
      {activePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {activePopup === SETTINGS_POPUP ? (
        <SettingsPopup
          closePopup={closePopup}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
          messageData={mainListingData}
          getListing={getListing}
          is_admin={is_admin}
        />
      ) : activePopup === HIDDEN_NOTIF_POPUP ? (
        <HiddenNotifPopup
          closePopup={closePopup}
          messageData={mainListingData}
          updateItems={updateItems}
          is_admin={is_admin}
        />
      ) : (
        ""
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </>
  );
};

export default NotificationInbox;
