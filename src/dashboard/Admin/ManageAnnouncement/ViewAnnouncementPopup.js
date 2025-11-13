import moment from "moment";
import React from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { getStagingColor } from "../../../utils/common";

const ViewAnnouncementPopup = ({
  setChildToParentValue,
  selectedUser,
  resetAnnouncement,
}) => {
  const handleClosePopup = () => {
    resetAnnouncement();
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">View</div>
            <div
              className="ml-3 cursor-pointer"
              onClick={() => handleClosePopup()}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-y-auto flex-auto">
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Title
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.title}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Description
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.description}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                User Type
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.UserTypes}
              </span>
            </div>

            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Role
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.roles?.map((item) => {
                  return (
                    <>
                      {item?.role_name}
                      <i className="last:hidden">,&nbsp;</i>
                    </>
                  );
                })}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Domain
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {(selectedUser?.UpdatedCategory || [])?.map((item, i) => {
                  return (
                    <div key={i}>
                      {item.label}
                      <ul className=" list-disc ml-24p p-0">
                        {(item?.options || [])?.map((data, I) => {
                          return <li key={I}>{data?.label}</li>;
                        })}
                      </ul>
                    </div>
                  );
                })}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Transaction Type
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.transactionTypes?.map((item) => {
                  return (
                    <>
                      {item.name}
                      <i className="last:hidden">,&nbsp;</i>
                    </>
                  );
                })}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                API
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.apiVersions?.map((item) => {
                  return (
                    <>
                      {item.version}
                      <i className="last:hidden">,&nbsp;</i>
                    </>
                  );
                })}
              </span>
            </div>

            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Valid Till
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {moment(selectedUser?.validTill).format("DD/MM/YYYY")}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Status
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                <span
                  className={`${getStagingColor(selectedUser?.status_text)}`}
                >
                  {selectedUser?.status_text}
                </span>
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Published By
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {selectedUser?.created_by_name}
              </span>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                Published On
              </label>
              <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {moment(selectedUser?.created_at).format("DD/MM/YYYY")}
              </span>
            </div>
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
              <SubmitBtn
                type="button"
                name="Close"
                onClickFunc={() => handleClosePopup()}
                className="button-outline"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAnnouncementPopup;
