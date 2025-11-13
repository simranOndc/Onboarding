import moment from "moment";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AnnouchmentIcon from "../../../common/icons/AnnouchmentIcon";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import CommonPopup from "../../../common/popup";
import AttachmentIcon from "../../../common/icons/AttachmentIcon";
import DownloadIcons from "../../../common/icons/DownloadIcons";

const AnnouncementsBox = () => {
  const [announcementList, setAnnouncementList] = useState([]);

  const [openPopUp, setOpenPopUp] = useState(false);
  const [AnnouncementItem, setAnnouncementItem] = useState();

  const getAnnouncementData = async () => {
    const data = await apiCallPost(URLS.ANNOUNCEMENT_LIST, {}, true);
    if (data?.data?.status === "success") {
      const arr = data?.data?.data?.list;
      setAnnouncementList(arr);
    }
  };

  const openViewPopup = (item) => {
    setAnnouncementItem(item);
    setOpenPopUp(true);
  };

  useEffect(() => {
    getAnnouncementData();
  }, []);

  return (
    <>
      <div className="rounded-[20px] px-10p lg:px-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite max-h-[255px] overflow-y-auto">
        <div className="flex items-center text-left w-full text-colorLightBlack py-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight bg-[#fff] sticky top-[0] left-[0]">
          <AnnouchmentIcon className="flex-shrink-0 mr-5p" /> Announcements
        </div>
        <ul className="list-none m-0 p-0 grid md:grid-cols-2 md:gap-[20px] ">
          {announcementList.length > 0 ? (
            announcementList?.map((items, index) => {
              return (
                <li
                  className="block p-12p text-sm font-bold border-b-[1px] border-solid border-colorGreyLight"
                  key={index}
                >
                  {items?.title}
                  <span className="mt-2p block w-full text-colorDarkGrey text-sm font-normal">
                    <span className="font-bold">Valid till-</span>{" "}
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
            })
          ) : (
            <li className="p-12p text-center">No Announcement Available</li>
          )}
        </ul>
      </div>

      {openPopUp && (
        <CommonPopup
          setShowInfo={setOpenPopUp}
          title={"Announcements"}
          submitBtn={true}
          btnOne="Close"
          handleClosePopup={() => setOpenPopUp(false)}
        >
          <div className="text-sm font-bold text-colorGrey mb-6p">
            {AnnouncementItem?.title}
          </div>
          <p className="font-normal text-sm mb-8p">
            {AnnouncementItem?.description}
          </p>
          <p className="font-normal text-sm mb-10p">
            <span className="font-bold">Valid till-</span>
            {moment(AnnouncementItem?.validTill).format("DD/MM/YYYY")}
          </p>
          {AnnouncementItem?.resource_links?.map((itemLink, itemIndex) => {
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
    </>
  );
};

export default AnnouncementsBox;
