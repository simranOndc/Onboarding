import moment from "moment/moment";
import { useEffect, useState } from "react";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import TimeInput from "../../../common/FormsFields/TimeInput";
import { ToastMessages } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import ToggleRadio from "../../../common/toggleRadio";
import { apiCallPost } from "../../../utils/api";
import {
  changeStrInTime,
  checkValidation,
  isEmpty,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { days } from "./constant";

/**
 * CreateRequirementPopup Component
 * This component handles the creation and editing of webinar requirements.
 * It manages the form inputs, validates the data, and submits the form to the API.
 */

const CreateRequirementPopup = ({
  setChildToParentValue,
  metaData,
  setIsCreateWebinarPopup,
  selectedUser,
  setShowMsg = () => {},
  setIsSuccess = () => {},
  setSelectedUser = () => {},
  getListing,
  webinarData,
  setWebinarData,
  resetData,
}) => {
  // Check if editing an existing webinar
  const isEdit = selectedUser?.title;

  // State variables to manage form inputs and errors
  const [duration, setDuration] = useState(selectedUser.duration || 0);
  const [error, setError] = useState(false);
  const [timeError, setTimeError] = useState(false);
  const [scheduleDay, setScheduleDay] = useState(days);
  const [status, setStatus] = useState([]);
  const [isExpired, setIsExpired] = useState(webinarData?.never_expire);
  useEffect(() => {
    // Validate end time and duration
    let err = true;
    let _duration = Number((duration || "").split(":").join(""));
    if (
      webinarData.end_time === null ||
      webinarData.end_time === "" ||
      _duration < 1
    ) {
      err = true;
      setTimeError(err);
      return;
    } else {
      err = false;
      setTimeError(err);
      return;
    }
  }, [webinarData?.end_time, webinarData?.start_date]);

  useEffect(() => {
    // Initialize form data if editing
    if (isEdit) {
      let _host_admin_user_id = [];
      (selectedUser.host_admin_user_id || [])?.map((item) =>
        _host_admin_user_id.push({
          label: item?.first_name,
          value: item?.user_id,
        })
      );
      let _selectedUser = {
        ...selectedUser,
        type: metaData.type.find((item) => item.value == selectedUser.type),
        start_time: changeStrInTime(selectedUser.start_time),
        end_time: changeStrInTime(selectedUser.end_time),
        host_admin_user_id: _host_admin_user_id,
        never_expire: isExpired,
        max_allowed_participants: selectedUser?.maxParticipants,
        mode_of_webinar: metaData.mode_of_webinar.find(
          (item) => item.value == selectedUser.modeofwebinar
        ),
        status: metaData.status.find(
          (item) => item.value == selectedUser.status
        ),
        frequency: metaData.frequency.find(
          (item) => item.value == selectedUser.frequency
        ),
      };
      setWebinarData(_selectedUser);
      let filteredDays = days.map((day) => ({
        ...day,
        checked: _selectedUser?.weekday?.includes(day.value) ? true : false,
      }));
      const temp = filteredDays.filter((item) => item.checked === true);
      if (temp < 1) {
        filteredDays = [...days];
      }
      setScheduleDay(filteredDays);
    }
  }, []);

  // Filtering status options
  useEffect(() => {
    const oldStatus = metaData?.status;
    const newStatus = oldStatus?.filter((item) => item.value != "2");
    setStatus(newStatus);
  }, []);

  // Function to reset time
  const resetTime = (date = "") => {
    let _temp = JSON.parse(JSON.stringify(webinarData));
    _temp.end_time = null;
    _temp.start_time = null;
    if (date) {
      _temp.start_date = date;
    }
    setWebinarData(_temp);
    setDuration(0);
  };

  // Function to check for errors
  const checkError = (valType, val, temp) => {
    let err = true;
    if (
      temp?.status === "" ||
      !(temp?.host_admin_user_id || []).length > 0 ||
      temp?.title === "" ||
      temp?.type === "" ||
      temp?.venue_link === "" ||
      temp?.mode_of_webinar === "" ||
      temp?.max_allowed_participants === "" ||
      temp?.frequency === "" ||
      checkValidation(valType, val)
    ) {
      err = true;
    } else {
      err = false;
    }
    setError(err);
  };

  // Function to handle popup close
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setIsCreateWebinarPopup(false);
    setSelectedUser({});
    resetData();
  };

  // Function to handle input changes
  const changeHandler = (field, value, valType, i) => {
    if (field === "day") {
      const _scheduleDay = JSON.parse(JSON.stringify(scheduleDay));
      _scheduleDay[i].checked = value?.target?.checked;
      if (_scheduleDay.filter((item) => item?.checked === true)?.length < 1) {
        return ToastMessages("You must select one value", true);
      } else {
        setScheduleDay(_scheduleDay);
      }
    } else {
      let _temp = JSON.parse(JSON.stringify(webinarData));
      _temp[field] = value;
      checkError(valType, value, _temp);
      setWebinarData(_temp);
    }
  };

  // Function to calculate duration
  const calculateDuration = (endTme) => {
    const startMoment = moment(webinarData.start_time);
    const endMoment = moment(endTme);
    const duration = moment.duration(endMoment.diff(startMoment));
    const hours = duration.hours();
    const minutes = duration.minutes();
    const _hours = minutes >= 59 ? hours + 1 : hours;
    const _minutes =
      minutes == 59 ? 0 : minutes == 29 || minutes == 30 ? 30 : 0;
    setDuration(_hours + ":" + _minutes);
  };

  // Function to handle form submission
  const submitHandler = async () => {
    let _host_admin_user_id = [];
    webinarData.host_admin_user_id.map((item) =>
      _host_admin_user_id.push(item.value)
    );
    const _payload = [];
    scheduleDay.forEach((data) => data.checked && _payload.push(data.value));
    const payload = {
      title: webinarData?.title,
      description: webinarData?.description,
      type: Number(webinarData?.type?.value),
      host_admin_user_id: _host_admin_user_id,
      max_allowed_participants: Number(webinarData?.max_allowed_participants),
      mode_of_webinar: Number(webinarData?.mode_of_webinar?.value),
      status: Number(webinarData?.status?.value),
      start_date: moment(webinarData?.start_date).format("YYYY-MM-DD"),
      start_time: moment(webinarData?.start_time).format("HH:mm:ss"),
      end_time: moment(webinarData?.end_time).format("HH:mm:ss"),
      duration: duration,
      frequency: Number(webinarData?.frequency?.value),
      venue_link: webinarData?.venue_link,
      webinar_id: selectedUser?.webinar_id || "",
      webinar_date_timing_id: selectedUser?.webinar_date_timing_id || "",
      weekday: _payload,
      never_expire: isExpired ? 1 : 0,
    };
    if (webinarData?.frequency?.value != 2) {
      delete payload.weekday;
    }
    const url = isEdit ? URLS.WEBINAR_UPDATE : URLS.CREATE_WEBINAR;
    const data = await apiCallPost(url, payload, true);
    if (data?.data?.status === "success") {
      setShowMsg(data?.data?.data?.message);
      setIsSuccess(true);
      getListing();
      handleClosePopup();
    }
  };
  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {isEdit ? "Update Webinar" : "Create Webinar"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-8p pb-4p relative overflow-y-auto flex-auto">
            <TextInput
              className=""
              label="Title"
              name="Title"
              validationType="name"
              value={webinarData.title}
              onChange={(e) => changeHandler("title", e.target.value, "name")}
              errorMessage="Please enter valid requirement display title"
              required={true}
            />
            <TextInput
              className=""
              label="Description"
              name="description"
              maxLength={500}
              value={webinarData.description}
              onChange={(e) => changeHandler("description", e.target.value, "")}
              errorMessage="Please enter valid resource description"
              required={false}
            />
            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
              <DropdownInput
                title='Type'
                name="status_type"
                placeholder="Type"
                value={webinarData.type}
                options={metaData?.type}
                required={true}
                className=""
                onChange={(e) => changeHandler("type", e, "dropdown")}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select status type"
              />
            </div>
            <DropdownInput
            title='Host Details'
              name="host_admin_user_id"
              placeholder="Host Details"
              value={webinarData.host_admin_user_id}
              options={metaData?.host_admin_users}
              required={true}
              isMulti={true}
              chips={true}
              onChange={(e) =>
                changeHandler("host_admin_user_id", e, "dropdown")
              }
              validateSelf={true}
              validationType="dropDown"
              onMenuClose={true}
              errorMessage="Please select host details"
            />
            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
              <TextInput
                className=""
                label="Number of Participants"
                name="max_allowed_participants"
                type="number"
                validationType="number"
                maxLength={500}
                value={webinarData.max_allowed_participants}
                onChange={(e) =>
                  changeHandler("max_allowed_participants", e.target.value, "")
                }
                required={true}
              />
              <DropdownInput
               title='Mode of Webinar'
                name="mode_of_webinar"
                placeholder="Mode of Webinar"
                value={webinarData.mode_of_webinar}
                options={metaData.mode_of_webinar}
                required={true}
                className=""
                onChange={(e) =>
                  changeHandler("mode_of_webinar", e, "dropDown")
                }
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select mode of webinar"
              />
              <DropdownInput
              title ="Status"
                name="status"
                placeholder="Status"
                value={webinarData.status}
                options={status}
                required={true}
                className=""
                onChange={(e) => changeHandler("status", e, "dropDown")}
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select status"
              />

              <DateInput
                name="Enter Start Date"
                selectedDate={
                  webinarData?.start_date
                    ? new Date(webinarData.start_date)
                    : null
                }
                passDateToComponent={(date) => {
                  const temp = { ...webinarData, start_date: date };
                  setWebinarData(temp);
                  resetTime(date);
                  checkError("start_date", date, temp);
                }}
                validationType="date"
                minDate={new Date()}
                classParent="mb-24p"
                dateFormat="dd/MM/yyyy"
                required={true}
                disabled={isEdit ? true : false}
              />
              <TimeInput
                name="Start Time"
                classParent="mb-24p"
                selectedDate={
                  webinarData?.start_time
                    ? new Date(webinarData?.start_time)
                    : null
                }
                passDateToComponent={(date) => {
                  setWebinarData({
                    ...webinarData,
                    start_time: date,
                    end_time: null,
                  });
                  setDuration(0);
                }}
                minTime={
                  new Date().getDate() ===
                  new Date(
                    webinarData.start_date ?? new Date().getTime()
                  ).getDate()
                    ? new Date()
                    : new Date().setHours(0, 0, 0)
                }
                maxTime={new Date().setHours(23, 59, 59)}
                dateFormat="hh:mm"
                showTimeSelect
                showTimeSelectOnly
                validationType="date"
                required={true}
                timeIntervals={30}
              />
              <TimeInput
                name="End Time"
                classParent="mb-24p"
                timeIntervals={30}
                selectedDate={
                  webinarData?.end_time ? new Date(webinarData?.end_time) : null
                }
                passDateToComponent={(date) => {
                  setWebinarData({
                    ...webinarData,
                    end_time: date,
                  });
                  calculateDuration(date);
                }}
                minTime={webinarData.start_time ? webinarData.start_time : null}
                maxTime={
                  webinarData.start_time
                    ? new Date().setHours(23, 59, 59)
                    : null
                }
                validationType="date"
                dateFormat="hh:mm"
                showTimeSelect
                showTimeSelectOnly
                required={true}
              />
              <TextInput
                className=""
                label="Duration"
                name="duration"
                value={duration}
                onChange={() => {}}
                disable={true}
              />
              <DropdownInput
               title ="Frequency"
                name="Frequency"
                placeholder="Frequency"
                value={webinarData.frequency}
                options={metaData?.frequency}
                required={true}
                className=""
                onChange={(e) => changeHandler("frequency", e, "dropDown")}
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select Frequency type"
              />
              <div className="pl-[4px]">
                <ToggleRadio
                  setIsToggle={setIsExpired}
                  isToggle={isExpired}
                  title="Never Expire"
                />
              </div>
            </div>
            {webinarData?.frequency?.value === "2" && (
              <div className="flex">
                {scheduleDay.map((day, i) => {
                  return (
                    <span className="mr-[12px]" key={i}>
                      <CheckboxInput
                        name={day?.label}
                        label={day?.label}
                        value={day.value}
                        checked={day?.checked}
                        onChange={(e) => changeHandler("day", e, day.value, i)}
                        className="mb-1 text-blue"
                        infoIcon={true}
                        submitBtn={true}
                      />
                    </span>
                  );
                })}
              </div>
            )}
            <TextInput
              className=""
              label="Venue/Link to Webinar"
              name="venue_link"
              validationType="text"
              maxLength={500}
              value={webinarData.venue_link}
              onChange={(e) =>
                changeHandler("venue_link", e.target.value, "text")
              }
              errorMessage="Please enter valid link"
              required={true}
            />
          </div>
          <div className="p-24p pt-20p grid sm:grid-cols-1 md:grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              onClickFunc={handleClosePopup}
              className="button-outline"
            />
            <SubmitBtn
              type="submit"
              name={isEdit ? "Update Webinar" : "Publish Webinar"}
              onClickFunc={() => submitHandler()}
              className={`${
                error ||
                timeError ||
                (isEmpty(isEdit) &&
                  !moment(webinarData?.start_date).isSameOrAfter(
                    moment().format("YYYY-MM-DD")
                  ))
                  ? "disable"
                  : ""
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequirementPopup;
