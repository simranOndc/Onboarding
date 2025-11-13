import moment from "moment";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AttachmentIcon from "../../../common/icons/AttachmentIcon";
import DownloadIcons from "../../../common/icons/DownloadIcons";
import CommonPopup from "../../../common/popup";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const WhatNew = () => {
  const [whatNewAnnouncementList, setWhatNewAnnouncementList] = useState([]);
  const [openPopUp, setOpenPopUp] = useState(false);
  const [whatNewItem, setWhatNewItem] = useState();

  useEffect(() => {
    getWhatNewAnnouncementData();
  }, []);

  const getWhatNewAnnouncementData = async () => {
    const data = await apiCallPost(URLS.NP_NEW_ANNOUNCEMENT_LIST, {}, true);
    if (data?.data?.status === "success") {
      const arr = data?.data?.data?.list;
      setWhatNewAnnouncementList(arr);
    }
  };

  const openViewPopup = (item) => {
    setWhatNewItem(item);
    setOpenPopUp(true);
  };

  return (
    <>
      <div className="rounded-[20px] px-10p lg:px-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1 max-h-[420px] overflow-y-auto">
        <div className="flex items-center text-left w-full text-colorLightBlack py-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight bg-[#fff] sticky top-[0] left-[0]">
          <span className="text-lg">What&apos;s </span>
          <span className="bg-[#1C75BC] text-white text-sm font-normal p-2p rounded-[4px] ml-[6px]">
            New!
          </span>
        </div>
        <ul className="list-none m-0 p-0 grid md:grid-cols-3 md:gap-[20px] ">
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
              }
            })
          ) : (
            <li className="p-12p text-center">No Announcement Available</li>
          )}
        </ul>
      </div>

      {openPopUp && (
        <CommonPopup
          setShowInfo={setOpenPopUp}
          title={"What's New"}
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
    </>
  );
};

export default WhatNew;
