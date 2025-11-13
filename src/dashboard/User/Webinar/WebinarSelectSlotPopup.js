import moment from "moment/moment";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

// Initial time structure for date and time selection
const initialTime = {
  webinar_date_timing_id: "",
  start_date: "",
  start_time: "",
  end_time: "",
};

// WebinarSelectSlotPopup component allows users to select a slot for a webinar
const WebinarSelectSlotPopup = ({
  setChildToParentValue,
  rowData,
  slotList,
  setShowMsg,
}) => {
  // State for managing selected date and time
  const [dateTime, setDateTime] = useState(initialTime);

  // Hook for navigation
  const navigate = useNavigate();

  // Function to reset date and time selection
  const resetTime = () => {
    setDateTime(initialTime);
  };

  // Function to book the selected webinar slot
  const bookWebinarSlot = async () => {
    const payload = {
      webinar_id: rowData.webinar_id,
      webinar_date_timing_id: slotList?.[0]?.webinar_date_timing_id,
      date: dateTime.start_date,
      time: dateTime.start_time,
    };
    const data = await apiCallPost(URLS.BOOK_WEBINAR, payload, true, false);
    if (data?.data?.status === "success") {
      setShowMsg(data?.data?.data?.message);
      handleClosePopup();
      setTimeout(() => {
        navigate("/");
      }, 3000);
    }
  };

  // Function to handle the closing of the popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    resetTime();
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[592px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-10p border-b border-solid border-colorGrey/12 mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              Select Slot
            </div>
            <div
              className="ml-1 md:ml-3 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
            <div className="text-md text-colorLightBlack mb-6p">
              <span className="font-bold">Frequency:&nbsp;</span>
              {slotList?.[0]?.frequency}
            </div>
            <div className="text-md text-colorLightBlack mb-6p font-bold">
              Date
            </div>
            <ul className="flex gap-8p flex-wrap">
              {slotList?.length && slotList[0]?.dates.length
                ? slotList[0]?.dates?.slice(0, 12)?.map((date, i) => {
                    return (
                      <li
                        key={i}
                        onClick={() =>
                          setDateTime({ ...dateTime, start_date: date })
                        }
                        className={`${
                          dateTime?.start_date === date
                            ? "active text-colorDarkBlue bg-bgDarkBlue/10"
                            : "text-colorDarkGrey border-colorDarkGrey"
                        } border cursor-pointer rounded-lg text-sm font-bold p-12p `}
                      >
                        <div className="leading-none">
                          {moment(date).format("DD MMM YY")}
                        </div>
                      </li>
                    );
                  })
                : "No slot available"}
            </ul>
            {slotList.length && slotList[0]?.dates.length ? (
              <>
                <div className="text-md text-colorLightBlack mb-6p mt-24p font-bold">
                  Time
                </div>
                <ul className="flex gap-8p flex-wrap">
                  <li
                    onClick={() =>
                      setDateTime({
                        ...dateTime,
                        start_time: slotList?.[0]?.start_time,
                        end_time: slotList?.[0]?.end_time,
                      })
                    }
                    className={`${
                      dateTime?.start_time && dateTime?.end_time
                        ? "active text-colorDarkBlue bg-bgDarkBlue/10"
                        : "text-colorDarkGrey border-colorDarkGrey"
                    } border rounded-lg text-sm font-bold p-12p cursor-pointer`}
                  >
                    {(slotList?.[0]?.start_time || ":").split(":")?.[0] +
                      ":" +
                      (slotList?.[0]?.start_time || ":").split(":")?.[1]}{" "}
                    -{" "}
                    {(slotList?.[0]?.end_time || ":").split(":")?.[0] +
                      ":" +
                      (slotList?.[0]?.end_time || ":").split(":")?.[1]}
                  </li>
                </ul>
              </>
            ) : (
              ""
            )}
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
              <SubmitBtn
                onClickFunc={bookWebinarSlot}
                type="button"
                name="Book Now"
                className={`${
                  dateTime?.start_date == "" || dateTime?.start_time == ""
                    ? "disable"
                    : ""
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebinarSelectSlotPopup;
