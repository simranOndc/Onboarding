import classNames from "classnames";
import { useEffect, useState } from "react";
import AsyncSelect from "react-select/async";
import CloseIcon from "../../icons/CloseIcon";
import { DropdownOption } from "./styled";

const AsyncDropdownInput = (props) => {
  const { SHOW_PLACEHOLDER = true } = props;
  // Pass any props that react select accepts
  // examples -> autoFocus, className, classNamePrefix, isDisabled, isMulti, isSearchable, name, onChange, options, placeholder, value
  const [error, setError] = useState(false);
  const [focus, setFocus] = useState(false);

  useEffect(() => {
    if (props?.isMulti) {
      if (props?.value?.length) {
        setError(false);
      }
    } else if (props.value) {
      setError(false);
      // }
    }
  }, [props.value]);

  const hasValue = () => {
    if (props?.isMulti) {
      return props?.value?.length;
    } else {
      return props?.value?.value;
    }
  };
  const delItem = (item) => {
    let i = props?.value?.findIndex((data) => data.value === item.value);
    let _temp = JSON.parse(JSON.stringify(props.value));
    _temp.splice(i, 1);
    props.onChange(_temp);
  };
  useEffect(() => {
    if (props?.isSubmit) {
      setError(!hasValue());
      setFocus(false);
    }
  }, [props?.isSubmit]);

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
          !SHOW_PLACEHOLDER ? "block md:hidden" : "hidden"
        }`}
      >
        {props?.title || ""}{" "}
        {props.required ? <sup className="ondc-required"> *</sup> : ""}
      </div>
      <div className="relative custom-right-padding" title={props?.title || ""}>
        <label
          className={`selectOptionLabel md:flex ${
            SHOW_PLACEHOLDER ? "" : "hidden md:flex"
          }`}
        >
          <span className="lable-text">{props.label || props.placeholder}</span>
          {props.required ? <sup className="ondc-required"> *</sup> : ""}
        </label>
        <AsyncSelect
          cacheOptions
          defaultOptions={props.options}
          // loadOptions={props.promiseOptions}
          {...props}
          className={props.className}
          isClearable={true}
          placeholder=" "
          hideSelectedOptions={props?.isMulti}
          maxMenuHeight={168}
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
                className="flex pl-8p pr-2p py-[3px] rounded-[4px] text-xs font-bold mr-[5px] mb-[5px] text-colorOrange bg-colorOrange/10"
              >
                {item.label}
                <span
                  className="ml-4p cursor-pointer shrink-0"
                  onClick={() => delItem(item)}
                >
                  <CloseIcon width="18" height="18" color="#193272" />
                </span>
              </span>
            );
          })}
      </div>
    </DropdownOption>
  );
};

export default AsyncDropdownInput;
