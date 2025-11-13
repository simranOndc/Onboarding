import ical from "ical-generator";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CloseIcon from "../../../common/icons/CloseIcon";
import DownloadIcons from "../../../common/icons/DownloadIcons";
import SubmitBtn from "../../../common/submitBtn";

const JoinLink = ({ closePopup, innerSelectedItem }) => {
  useEffect(() => {
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);
  const handleDownload = () => {
    const time = innerSelectedItem?.time?.split("-");
    const cal = ical({
      name: "Your Calendar Name",
    });

    // Add events to the calendar
    cal.createEvent({
      start: new Date(innerSelectedItem?.date + " " + time[0]),
      end: new Date(innerSelectedItem?.date + " " + time[1]),
      summary: innerSelectedItem?.title,
      url: innerSelectedItem?.meeting_link, 
      location: innerSelectedItem?.meeting_link,
    });

    // Convert calendar to .ics format
    const calendarData = cal.toString();

    // Create a Blob from the data
    const blob = new Blob([calendarData], { type: "text/calendar" });

    // Create a link element
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "invite.ics");
    document.body.appendChild(link);

    // Trigger the download
    link.click();

    // Clean up
    document.body.removeChild(link);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              JoinLink
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={() => closePopup()}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="my-24p text-center">
            {innerSelectedItem?.meeting_link ? (
              <Link to={innerSelectedItem?.meeting_link} target="_blank">
                {innerSelectedItem?.meeting_link}
              </Link>
            ) : (
              ""
            )}
          </div>
          <button
            className="mb-[24px] gap-[10px] flex justify-center"
            onClick={handleDownload}
          >
            Invite.ics <DownloadIcons />
          </button>
          <div className="p-24p pt-0 text-center m-auto">
            <SubmitBtn
              type="submit"
              name="Close"
              onClickFunc={() => closePopup()}
              className="button-outline min-w-[220px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinLink;
