import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { checkValidation } from "../../../utils/common";
import CalenderIcon from "../../icons/CalenderIcon";
import { DatePickerStyle } from "./styled";

const DateInput = ({
  name,
  showYearPicker,
  dateFormat,
  timeFormat = "HH:mm",
  passDateToComponent = () => {},
  selectedDate,
  classParent = "",
  disabled = false,
  maxDate,
  minDate,
  required,
  onFocus = () => {},
  onCalendarOpen = () => {},
  onCalendarClose = () => {},
  inline = false,
  validationType,
  errorMessage,
  withPortal = false,
  portalId = "",
  onBlur = () => {},
  showTimeSelect = false,
  SHOW_PLACEHOLDER = true,
}) => {
  // State variables for managing form data and error handling
  const [activeDatePicker, setActiveDatePicker] = useState(false);
  const [error, setError] = useState(false);
  const [validationError, setValidationError] = useState(false);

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
    const date = val ? new Date(val) : "";
    passDateToComponent(date);
  };

  return (
    <DatePickerStyle
      className={`relative ${disabled ? "disabled" : ""} ${classParent} ${
        activeDatePicker || selectedDate ? "active" : ""
      } ${error && validationError && "ondc-error"}`}
      title={name}
    >
      <div>
        <div
          className={`top-label ${
            !SHOW_PLACEHOLDER ? "block md:hidden" : "hidden"
          }`}
        >
          {name}{" "}
          {required ? (
            <sup className="ondc-required text-[#e12e2e]"> *</sup>
          ) : (
            ""
          )}
        </div>
        <div className="relative">
          <ReactDatePicker
            onChange={onChange}
            value={(date) => selectedDate(date)}
            selected={selectedDate}
            dateFormat={dateFormat}
            timeFormat={timeFormat}
            onCalendarOpen={calendarOpen}
            onCalendarClose={calendarClose}
            maxDate={maxDate}
            minDate={minDate ? minDate : ""}
            peekNextMonth
            showMonthDropdown
            showYearDropdown
            showYearPicker={showYearPicker || false}
            dropdownMode="select"
            disabled={disabled}
            // placeholderText={name}
            showTimeSelect={showTimeSelect}
            className="w-full"
            onBlur={() => {
              onBlur();
              setValidationError(checkValidation(validationType, selectedDate));
              setError(checkValidation(validationType, selectedDate));
            }}
            onFocus={onFocus ? onFocus : () => {}}
            inline={inline}
            withPortal={withPortal}
            portalId={portalId}
          />
          <label
            className={`max-w-[246px] md:max-w-full ${
              SHOW_PLACEHOLDER ? "" : "hidden md:block"
            }`}
          >
            {name}{" "}
            {required ? (
              <sup className="ondc-required text-[#e12e2e]"> *</sup>
            ) : (
              ""
            )}
          </label>
          <span className="absolute top-[9px] right-[16px] pointer-events-none">
            {!inline && <CalenderIcon />}
          </span>
        </div>
      </div>

      {error && validationError && (
        <div className="text-errorColor ondc-error-msg">
          {errorMessage || `Please select valid date`}
        </div>
      )}
    </DatePickerStyle>
  );
};

export default DateInput;
