import moment from "moment/moment";
import React from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { changeStrInTime } from "../../../utils/common";

const ViewWebinarPopup = ({
  setChildToParentValue,
  selectedUser,
  metaData,
  resetData,
}) => {
  // When click on cross or close then pop up will close and data will reset
  const handleClosePopup = () => {
    resetData();
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              View Webinar
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight rounded-lg">
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Title
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedUser?.title}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Description
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedUser?.description}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Type
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {
                    metaData.type.find(
                      (item) => item.value == selectedUser.type
                    ).label
                  }
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Host Details
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedUser.host_admin_user_id.map((item, i) => {
                    return (
                      <span key={i}>
                        {item?.first_name}{" "}
                        <i
                          className={
                            selectedUser?.host_admin_user_id?.length === i + 1
                              ? "hidden"
                              : ""
                          }
                        >
                          ,&nbsp;
                        </i>
                      </span>
                    );
                  })}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Number of Participants
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedUser?.maxParticipants}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Mode of Webinar
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {
                    metaData.mode_of_webinar.find(
                      (item) => item.value == selectedUser.modeofwebinar
                    ).label
                  }
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Never Expire
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedUser.never_expire ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Status
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {
                    metaData.status.find(
                      (item) => item.value == selectedUser.status
                    ).label
                  }
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Date
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {moment(selectedUser.start_date).format("DD/MM/YYYY")}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Start Time
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {moment(changeStrInTime(selectedUser.start_time)).format(
                    "hh:mm A"
                  )}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  End Time
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {moment(changeStrInTime(selectedUser.end_time)).format(
                    "hh:mm A"
                  )}
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Duration
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {selectedUser.duration} Hour
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Frequency
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {
                    metaData.frequency.find(
                      (item) => item.value == selectedUser.frequency
                    ).label
                  }
                </span>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <span className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                  Venue/Link to Webinar
                </span>
                <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left break-all">
                  {selectedUser.modeofwebinar === 1 ? (
                    <a
                      href={selectedUser?.venue_link}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {selectedUser?.venue_link}
                    </a>
                  ) : (
                    <span>{selectedUser?.venue_link}</span>
                  )}
                </span>
              </div>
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

export default ViewWebinarPopup;
