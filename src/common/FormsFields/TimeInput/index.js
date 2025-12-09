import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { checkValidation } from "../../../utils/common";
import CalenderIcon from "../../icons/CalenderIcon";
import { DatePickerStyle } from "./styled";

const TimeInput = ({
  name,
  passDateToComponent,
  selectedDate,
  classParent = "",
  disabled = false,
  required,
  onCalendarOpen = () => {},
  onCalendarClose = () => {},
  filterTime,
  minTime,
  maxTime,
  className,
  validationType,
  errorMessage,
  timeIntervals = 15,
}) => {
  // State variables for managing form data and error handling
  const [activeDatePicker, setActiveDatePicker] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const [error, setError] = useState(false);

  // Function to check for errors in form fields
  useEffect(() => {
    setValidationError(checkValidation(validationType, selectedDate));
  }, [selectedDate, validationType]);

  // Function to open calendar
  const calendarOpen = () => {
    setActiveDatePicker(true);
    onCalendarOpen();
  };

  // Function to close calendar
  const calendarClose = () => {
    setActiveDatePicker(false);
    onCalendarClose();
  };

  // Function to handle date input
  const onChange = (val) => {
    const date = val ? new Date(val) : null;
    passDateToComponent(date);
  };
  return (
    <DatePickerStyle
      title={name}
      className={`relative timePicker ${
        error && validationError ? "ondc-error" : ""
      } ${className} ${error && validationError && "ondc-error"}${
        disabled ? "disabled" : ""
      } ${classParent} ${activeDatePicker || selectedDate ? "active" : ""}`}
    >
      <div className="relative">
        <ReactDatePicker
          onChange={onChange}
          value={(date) => selectedDate(date)}
          selected={selectedDate}
          onCalendarOpen={calendarOpen}
          onCalendarClose={calendarClose}
          dropdownMode="select"
          disabled={disabled}
          className="w-full"
          showTimeSelect
          showTimeSelectOnly
          timeIntervals={timeIntervals}
          timeCaption="Time"
          dateFormat="h:mm aa"
          filterTime={filterTime}
          minTime={minTime}
          maxTime={maxTime}
          onBlur={() => {
            setError(checkValidation(validationType, selectedDate));
          }}
        />
        <label className="max-w-[246px] md:max-w-full">
          {name} {required ? <sup className="ondc-required"> *</sup> : ""}
        </label>
        <span className="absolute top-[9px] right-[16px] pointer-events-none">
          <CalenderIcon />
        </span>
      </div>
      {error && validationError && (
        <div className="text-errorColor ondc-error-msg text-sm">
          {errorMessage || `Please select valid time`}
        </div>
      )}
    </DatePickerStyle>
  );
};

export default TimeInput;
