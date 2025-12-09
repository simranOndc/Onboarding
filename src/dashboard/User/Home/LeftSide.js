import moment from "moment";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import AnnouchmentIcon from "../../../common/icons/AnnouchmentIcon";
import AttachmentIcon from "../../../common/icons/AttachmentIcon";
import DownloadIcons from "../../../common/icons/DownloadIcons";
import DropDownIcon from "../../../common/icons/DropDownIcon";
import CommonPopup from "../../../common/popup";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const LeftSide = () => {
  const [headerData, setHeaderData] = useState([]);
  const [adminShowMenu, setAdminShowMenu] = useState(false);
  const [announcementPopup, setAnnouncementPopup] = useState(false);
  const [selectedData, setSelectedData] = useState({});
  const [announcementList, setAnnouncementList] = useState([]);
  const [isActive, setIsActive] = useState(true);
  const [whatNewAnnouncementList, setWhatNewAnnouncementList] = useState([]);
  const [openPopUp, setOpenPopUp] = useState(false);
  const [whatNewItem, setWhatNewItem] = useState();

  const location = useLocation(); // Hook to get the current route
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Getting user data from Redux store

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    if (!userData?.is_admin) {
      getData();
    }
    getAnnouncementData();
    getWhatNewAnnouncementData();
  }, []);

  // useEffect hook to update header data when the route changes
  useEffect(() => {
    handelAdminHumberger();
    const _header = headerData;
    setHeaderData(
      _header.map((data) => {
        if (!data.children) return data;
        const selectedRoutePresent = data.children.find(
          (d) => d.route === location.pathname
        );
        if (selectedRoutePresent) {
          return { ...data, selected: true };
        } else {
          return { ...data, selected: false };
        }
      })
    );
  }, [location.pathname]);

  // Toggles the admin menu visibility
  const handelAdminHumberger = () => {
    setAdminShowMenu(!adminShowMenu);
  };

  // Fetches header data
  const getData = async () => {
    const data = await apiCallPost(URLS.ACTION_CENTER_LIST, {}, true);
    if (data?.data?.status === "success") {
      const arr = data?.data?.data;
      setHeaderData(arr);
    }
  };

  // Fetches announcement data
  const getAnnouncementData = async () => {
    const data = await apiCallPost(URLS.ANNOUNCEMENT_LIST, {}, true);
    if (data?.data?.status === "success") {
      const arr = data?.data?.data?.list;
      setAnnouncementList(arr);
    }
  };

  // Fetches "What's New" announcements
  const getWhatNewAnnouncementData = async () => {
    const data = await apiCallPost(URLS.NP_NEW_ANNOUNCEMENT_LIST, {}, true);
    if (data?.data?.status === "success") {
      const arr = data?.data?.data?.list;
      setWhatNewAnnouncementList(arr);
    }
  };

  // Opens the popup to view details of a "What's New" item
  const openViewPopup = (item) => {
    setWhatNewItem(item);
    setOpenPopUp(true);
  };
  return (
    <div className="left-side-container">
      {/* what new section */}
      <div className="rounded-[20px] px-12p lg:px-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-24p ">
        <div
          className="flex items-center text-left w-full text-colorLightBlack py-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight cursor-pointer justify-between"
          onClick={() => setIsActive((prev) => !prev)}
        >
          <span>
            <span className="text-lg">What&apos;s</span>{" "}
            <span className="bg-[#1C75BC] text-white text-sm font-normal p-2p rounded-[4px]">
              New!
            </span>
          </span>{" "}
          <span>{<DropDownIcon />}</span>
        </div>
        {isActive && (
          <ul
            className={`list-none m-0 p-0 ${
              whatNewAnnouncementList.length > 5
                ? "overflow-y-auto max-h-28 mr-[-12px] lg:mr-[-16px]"
                : ""
            }`}
          >
            {whatNewAnnouncementList.length > 0 ? (
              whatNewAnnouncementList?.map((items, index) => {
                if (items.isWhatsnew) {
                  return (
                    <li
                      className="rounded-[12px] block p-12p text-sm font-bold border-b-[1px] border-solid border-colorGreyLight break-words hover:bg-bgDarkBlue/[0.06]"
                      key={index}
                    >
                      {items?.title}
                      <span className="mt-2p block w-full text-colorDarkGrey text-sm font-normal">
                        <span className="font-bold">Valid till-</span>
                        {moment(items?.validTill).format("DD/MM/YYYY")}
                      </span>
                      <div
                        className="cursor-pointer block text-colorDarkBlue mt-8p"
                        onClick={() => openViewPopup(items)}
                      >
                        View Details
                      </div>
                    </li>
                  );
                }
              })
            ) : (
              <li className="p-12p text-center">No Announcement Available</li>
            )}
          </ul>
        )}
      </div>

      <div className="rounded-[20px] px-12p lg:px-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-24p">
        <div className="flex items-center text-left w-full text-colorLightBlack py-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
          <AnnouchmentIcon className="flex-shrink-0 mr-5p" /> Announcements
        </div>
        <ul
          className={`list-none m-0 p-0 block ${
            announcementList.length > 5
              ? "overflow-y-auto max-h-30 mr-[-12px] lg:mr-[-16px]"
              : ""
          } `}
        >
          {announcementList.length > 0 ? (
            announcementList?.map((items, index) => {
              return (
                <li
                  className="rounded-[12px] block p-12p text-sm font-bold border-b-[1px] border-solid border-colorGreyLight break-words hover:bg-bgDarkBlue/[0.06]"
                  key={index}
                >
                  {items?.title}
                  <span className="mt-2p block w-full text-colorDarkGrey text-sm font-normal">
                    <span className="font-bold">Valid till-</span>
                    {moment(items?.validTill).format("DD/MM/YYYY")}
                  </span>
                  <div>
                    <div
                      className="cursor-pointer block text-colorDarkBlue mt-8p"
                      onClick={() => {
                        setSelectedData(items);
                        setAnnouncementPopup(true);
                      }}
                    >
                      View Details
                    </div>
                  </div>
                </li>
              );
            })
          ) : (
            <li className="p-12p text-center">No Announcement Available</li>
          )}
        </ul>
        {announcementPopup && (
          <CommonPopup
            setShowInfo={setAnnouncementPopup}
            title={"Announcement"}
            submitBtn={true}
            btnOne="Close"
            handleClosePopup={() => setAnnouncementPopup(false)}
          >
            <div className="text-sm font-bold text-colorGrey mb-6p">
              {selectedData?.title}
            </div>
            <p className="font-normal text-sm mb-8p">
              {selectedData?.description}
            </p>
            <p className="font-normal text-sm mb-10p">
              <span className="font-bold">Valid till-</span>
              {moment(selectedData?.validTill).format("DD/MM/YYYY")}
            </p>
            {selectedData?.resource_links?.map((itemLink, itemIndex) => {
              return (
                <div
                  key={itemIndex}
                  className="mb-6p flex justify-between items-center border border-dashed border-[#BBD6EB] py-[8px] px-[12px] rounded-[4px] gap-1"
                >
                  <span
                    className=" text-ellipsis whitespace-nowrap overflow-hidden text-colorLightBlack text-xs font-bold"
                    title={itemLink?.resources?.label}
                  >
                    <AttachmentIcon className="shrink-0 mr-8p" />
                    {itemLink?.resources?.label}
                  </span>
                  <Link
                    to={itemLink?.resources?.full_url}
                    target="_blank"
                    className="inline-flex cursor-pointer shrink-0"
                  >
                    <DownloadIcons />
                  </Link>
                </div>
              );
            })}
          </CommonPopup>
        )}
      </div>
      {openPopUp && (
        <CommonPopup
          setShowInfo={setOpenPopUp}
          title={"Announcement"}
          submitBtn={true}
          btnOne="Close"
          handleClosePopup={() => setOpenPopUp(false)}
        >
          <div className="text-sm font-bold text-colorGrey mb-6p">
            {whatNewItem?.title}
          </div>
          <p className="font-normal text-sm mb-8p">
            {whatNewItem?.description}
          </p>
          <p className="font-normal text-sm mb-10p">
            <span className="font-bold">Valid till-</span>
            {moment(whatNewItem?.validTill).format("DD/MM/YYYY")}
          </p>
          {whatNewItem?.resource_links?.map((itemLink, itemIndex) => {
            return (
              <div
                key={itemIndex}
                className="mb-6p flex justify-between items-center border border-dashed border-[#BBD6EB] py-[8px] px-[12px] rounded-[4px] gap-1"
              >
                <span
                  className=" text-ellipsis whitespace-nowrap overflow-hidden text-colorLightBlack text-xs font-bold"
                  title={itemLink?.resources?.label}
                >
                  <AttachmentIcon className="shrink-0 mr-8p" />
                  {itemLink?.resources?.label}
                </span>
                <Link
                  to={itemLink?.resources?.full_url}
                  target="_blank"
                  className="inline-flex cursor-pointer shrink-0"
                >
                  <DownloadIcons />
                </Link>
              </div>
            );
          })}
        </CommonPopup>
      )}
    </div>
  );
};

export default LeftSide;
