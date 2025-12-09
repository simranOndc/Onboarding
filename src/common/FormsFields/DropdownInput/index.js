import classNames from "classnames";
import { useEffect, useState } from "react";
import Select from "react-select";
import CloseIcon from "../../icons/CloseIcon";
import { DropdownOption } from "./dropdownStyle";

const DropdownInput = (props) => {
  const { SHOW_PLACEHOLDER = true } = props;
  // Pass any props that react select accepts
  // examples -> autoFocus, className, classNamePrefix, isDisabled, isMulti, isSearchable, name, onChange, options, placeholder, value
  const [error, setError] = useState(false);
  const [focus, setFocus] = useState(false);

  // Function to check for errors in form fields
  useEffect(() => {
    if (props?.isMulti) {
      if (props?.value?.length) {
        setError(false);
      }
    } else if (props.value) {
      setError(false);
    }
  }, [props.value]);

  // Function to check if value is present
  const hasValue = () => {
    if (props?.isMulti) {
      return props?.value?.length;
    } else {
      return props?.value?.value;
    }
  };

  // Function to delete item from selected values
  const delItem = (item) => {
    let i = props?.value?.findIndex((data) => data.value === item.value);
    let _temp = JSON.parse(JSON.stringify(props.value));
    _temp.splice(i, 1);
    props.onChange(_temp);
  };
  return (
    <DropdownOption
      onFocus={() => setFocus(true)}
      onBlur={() => {
        setError(!hasValue());
        setFocus(false);
      }}
      className={`ondcDropdown ${focus ? "focus" : ""} ${
        hasValue() ? "value-present" : ""
      } ${props?.isMulti ? "ondc-multiselect hide-values" : ""} ${
        props?.className
      } ${error && props?.required && "ondc-error"} ${
        props.isDisabled && "disabled"
      } `}
    >
      <div
        className={`top-label  ${
          !SHOW_PLACEHOLDER ? "flex items-center md:hidden" : "hidden"
        }`}
      >
        {props?.title || ""}
        {props.required ? <sup className="ondc-required"> *</sup> : ""}
      </div>
      <div className="relative custom-right-padding" title={props?.title || ""}>
        <label
          title={props?.label || props.placeholder}
          className={`selectOptionLabel flex ${
            SHOW_PLACEHOLDER ? "" : "hidden md:flex"
          }`}
        >
          <span className="lable-text">
            {" "}
            {props.label || props.placeholder}
          </span>
          {props.required ? <sup className="ondc-required"> *</sup> : ""}
        </label>
        <Select
          {...props}
          className={props.className}
          classNamePrefix={props?.classNamePrefix}
          placeholder=" "
          hideSelectedOptions={props?.isMulti}
          // menuIsOpen={menuIsOpen}
          classNames={
            props?.isMulti && {
              option: ({ isDisabled, isFocused, isSelected }) =>
                classNames(
                  "checkbox-custom-option",
                  isSelected && "active-selected",
                  !isSelected && isFocused && "active-focused",
                  !isDisabled && isSelected && "active",
                  !isDisabled && !isSelected && "active-fd"
                ),
            }
          }
        />
      </div>
      {error && props.validateSelf && (
        <div className="text-errorColor ondc-error-msg">
          {props.errorMessage || `Please enter valid info`}
        </div>
      )}

      <div
        className={`${props?.value?.length > 0 ? "pt-6p" : ""} flex flex-wrap`}
      >
        {props?.chips &&
          props?.isMulti &&
          (props?.value || [])?.map((item, i) => {
            return (
              <span
                key={i}
                className="flex pl-4p py-[1px] rounded-[4px] text-sm mr-[5px] mb-[5px] text-colorDarkBlue bg-bgDarkBlue/10"
              >
                {item.label}
                <span
                  className="ml-4p cursor-pointer shrink-0"
                  onClick={() => delItem(item)}
                >
                  <CloseIcon width="18" height="18" />
                </span>
              </span>
            );
          })}
      </div>
    </DropdownOption>
  );
};

export default DropdownInput;
