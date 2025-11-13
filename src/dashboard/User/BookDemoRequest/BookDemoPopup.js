import moment from "moment";
import React, { useEffect, useState } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import TimeInput from "../../../common/FormsFields/TimeInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import DemoRequestAcceptPopup from "../../Admin/DemoRequest/DemoRequestAcceptPopup";

const initialTimeData = {
  start_time: "",
  end_time: "",
};
const BookDemoPopup = ({
  title,
  submitButtonName,
  adminPopup = false,
  closePopup,
  innerSelectedItem,
  expandedSelectedData,
  getExpandedList,
  setShowMsg,
  setIsSuccess = () => {},
}) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState(initialTimeData);
  const [demoAcceptPopup, setDemoAcceptPopup] = useState(false);
  const [minDate, setMinDate] = useState(new Date());

  useEffect(() => {
    // Set minimum date to the next day if the current time is past 5 PM
    const currentTime = moment().format("H");
    if (+currentTime >= 17) {
      setMinDate(moment().add(1, "days").toDate());
    }

    // Pre-fill the form if re-booking is allowed or if in admin mode
    if (innerSelectedItem?.actions?.can_re_book || adminPopup) {
      const date = innerSelectedItem?.date;
      const time = innerSelectedItem?.time;
      if (date) {
        const _selected = moment(date).toDate();
        setSelectedDate(_selected);
      }
      if (time) {
        const [start_time, end_time] = time.split("-");
        setSelectedTime({
          start_time: moment(start_time, "h:mm").toDate() || "",
          end_time: moment(end_time, "h:mm").toDate() || "",
        });
      }
    }

    // Cleanup function to remove overflow-hidden class from body when component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Function to handle slot creation
  const createSlot = () => {
    if (adminPopup) {
      setDemoAcceptPopup(true);
    } else {
      bookSlotNP();
    }
  };

  // Function to book the slot
  const bookSlotNP = async () => {
    const start_time = moment(selectedTime?.start_time, "h:mm A").format(
      "HH:mm"
    );
    const end_time = moment(selectedTime?.end_time, "h:mm A").format("HH:mm");
    const payload = {
      org_interest_config_obligation_id:
        innerSelectedItem?.org_interest_config_obligation_id || "",
      role_id: expandedSelectedData?.role_id,
      category_id: expandedSelectedData?.category_id,
      transaction_type_id: expandedSelectedData?.transaction_type_id,
      api_version_id: expandedSelectedData?.api_version_id,
      date: selectedDate ? moment(selectedDate).format("YYYY-MM-DD") : "",
      time: `${start_time}-${end_time}`,
    };
    const response = await apiCallPost(
      URLS.DEMO_REQUEST_CREATE_SLOT,
      payload,
      true
    );

    if (response?.data?.status === "success") {
      await getExpandedList();
      setShowMsg(response?.data?.data?.message);
      closePopup();
    }
  };

  // Function to handle rescheduling API call
  const rescheduleAPI = async (acceptPopupData) => {
    const start_time = moment(selectedTime?.start_time).format("H:mm");
    const end_time = moment(selectedTime?.end_time).format("H:mm");
    const payload = {
      book_demo_id: innerSelectedItem.book_demo_id,
      date: selectedDate ? moment(selectedDate).format("YYYY-MM-DD") : "",
      time: `${start_time}-${end_time}`,
      meeting_link: acceptPopupData?.meeting_link,
      remark: acceptPopupData?.remark,
    };
    const response = await apiCallPost(
      URLS.ADMIN_DEMO_RESCHEDULE,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      await getExpandedList();
      setIsSuccess(true);
      setShowMsg(response?.data?.data?.message);
      closePopup();
    }
  };

  // Function to handle date change
  const changeDate = (e) => {
    setSelectedTime(initialTimeData);
    setSelectedDate(e);
  };

  // Function to check if the form can be submitted
  const canSubmit = () => {
    return selectedDate && selectedTime?.start_time && selectedTime?.end_time;
  };

  return (
    <>
      <div
        className={`${
          demoAcceptPopup && "opacity-95"
        } fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]`}
      >
        <div className="max-w-[90%] sm:max-w-[440px] my-1 mx-auto flex items-center min-h-[calc(100%-32px)]  w-full">
          <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
            <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
              <div className="font-bold text-xl text-colorLightBlack">
                {title}
              </div>
              <div
                className="ml-1 cursor-pointer shrink-0"
                onClick={() => closePopup()}
              >
                <CloseIcon />
              </div>
            </div>
            {/* for scroll add this class: overflow-y-auto flex-auto */}
            <div className="p-24p pb-4p pt-4p bookDemoDatePicker ">
              <div className="w-full mb-24p">
                <DateInput
                  name={""}
                  passDateToComponent={(e) => changeDate(e)}
                  selectedDate={selectedDate || ""}
                  inline={true}
                  classParent="open-date-selector"
                  minDate={minDate}
                />
              </div>
              <div className="flex items-start justify-between">
                <div className="w-[46%]">
                  <TimeInput
                    name="Start Time"
                    classParent="mb-24p"
                    selectedDate={
                      selectedTime?.start_time
                        ? new Date(selectedTime?.start_time)
                        : null
                    }
                    passDateToComponent={(date) => {
                      setSelectedTime({
                        start_time: date,
                        end_time: null,
                      });
                    }}
                    minTime={
                      new Date().getDate() ===
                      new Date(selectedDate || new Date().getTime()).getDate()
                        ? new Date()
                        : new Date().setHours(0, 0, 0)
                    }
                    maxTime={new Date().setHours(23, 59, 59)}
                    dateFormat="hh:mm"
                    showTimeSelect
                    showTimeSelectOnly
                    validationType="date"
                    required={true}
                  />
                </div>
                <div className="mt-10p">to</div>
                <div className="w-[46%]">
                  <TimeInput
                    name="End Time"
                    classParent="mb-24p"
                    timeIntervals={15}
                    selectedDate={
                      selectedTime?.end_time
                        ? new Date(selectedTime?.end_time)
                        : null
                    }
                    passDateToComponent={(date) => {
                      setSelectedTime({
                        ...selectedTime,
                        end_time: date,
                      });
                    }}
                    minTime={
                      selectedTime.start_time
                        ? moment(selectedTime.start_time)
                            .add(1, "minutes")
                            .toDate()
                        : null
                    }
                    maxTime={
                      selectedTime.start_time
                        ? new Date().setHours(23, 59, 59)
                        : null
                    }
                    validationType="date"
                    dateFormat="hh:mm"
                    showTimeSelect
                    showTimeSelectOnly
                    required={true}
                  />
                </div>
              </div>
            </div>
            <div className="p-24p  text-center m-auto">
              <SubmitBtn
                type="submit"
                name={submitButtonName}
                onClickFunc={() => createSlot()}
                className={`min-w-[100%] ${!canSubmit() && "disable"}`}
              />
            </div>
          </div>
        </div>
      </div>
      {demoAcceptPopup ? (
        <DemoRequestAcceptPopup
          closePopup={() => setDemoAcceptPopup(false)}
          rescheduleAPI={(e) => rescheduleAPI(e)}
          reschedulePopup={true}
        />
      ) : (
        ""
      )}
    </>
  );
};

export default BookDemoPopup;
