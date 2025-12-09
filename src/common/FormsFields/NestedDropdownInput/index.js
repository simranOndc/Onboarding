import { useEffect, useState } from "react";
import CloseIcon from "../../icons/CloseIcon";
import DropDownIcon from "../../icons/DropDownIcon";
import CheckboxInput from "../CheckboxInput/CheckboxInput";
import TextInput from "../TextInput/TextInput";
import { NestedDropdown } from "./dropdownStyle";

// Component to render a nested dropdown input with search, selection, and error validation capabilities
const NestedDropdownInput = ({
  value = [],
  onChange = () => {},
  options = [],
  className,
  placeholder,
  validateSelf,
  required,
  errorMessage,
  disable,
  label,
  passLabelValueOptions = null,
  SHOW_PLACEHOLDER = true,
}) => {
  // State variables for managing form data and error handling
  const [dropdownOptions, setDropdownOptions] = useState(options);
  const [dropdownValues, setDropdownValues] = useState(
    value.length ? new Set(value) : new Set()
  );
  const [openID, setOpenID] = useState(""); // State to manage the ID of the open dropdown section
  const [searchKey, setSearchKey] = useState(""); // State to manage the search input value
  const [error, setError] = useState(false); // State to manage error handling
  const [focus, setFocus] = useState(false); // State to manage input focus
  const [render, setRender] = useState(false); // State to manage re-rendering of the component

  // Effect to update dropdown options when the options prop changes
  useEffect(() => {
    setDropdownOptions(options?.length ? options : []);
  }, [options]);

  // Effect to update selected values when the value prop changes
  useEffect(() => {
    const _value = value.length ? new Set(value) : new Set();
    setDropdownValues(_value);
    setRender((prv) => !prv);
  }, [value]);

  // Effect to clear error state if there are selected values
  useEffect(() => {
    if (dropdownValues.size) {
      setError(false);
    }
  }, [dropdownValues, render]);

  // Effect to filter dropdown options based on the search key, with a delay of 700ms
  useEffect(() => {
    const timer = setTimeout(() => {
      filterDropdownOptions();
    }, 700);
    return () => {
      clearTimeout(timer);
    };
  }, [searchKey]);

  // Function to filter dropdown options based on the search key
  const filterDropdownOptions = () => {
    const _dropdownOptions = JSON.parse(JSON.stringify(dropdownOptions));
    if (!_dropdownOptions.length) return;
    const _searchKey = searchKey?.trim().toLowerCase();
    if (!_searchKey) {
      //Reset hidden options
      const updated = _dropdownOptions.map((data) => {
        let options = data.options.map((item) => {
          return { ...item, hide: false };
        });
        return { ...data, hide: false, options };
      });
      setDropdownOptions(updated);
    } else {
      //hiding unmatched options
      const updated = _dropdownOptions.map((data) => {
        let hideParent = true;
        const label = data?.label ? data.label.trim().toLowerCase() : "";
        if (label?.includes(_searchKey)) {
          hideParent = false;
        }
        let options = data.options.map((item) => {
          if (label?.includes(_searchKey)) {
            return {
              ...item,
              hide: false,
            };
          }
          let childHide = true;
          const childLabel = item?.label ? item.label.trim().toLowerCase() : "";
          if (childLabel?.includes(_searchKey)) {
            childHide = false;
            hideParent = false;
          }
          return {
            ...item,
            hide: childHide,
          };
        });
        return { ...data, hide: hideParent, options };
      });
      setDropdownOptions(updated);
    }
  };

  // Function to handle opening and closing of the dropdown sections
  const openAccordian = (value) => {
    setOpenID((prv) => (prv === value ? "" : value));
  };

  // Function to handle selection/deselection of parent options
  const handleParentCheck = (item) => {
    const _set = dropdownValues;
    if (_set.has(item.value)) {
      // If parent is already selected, remove it and all its children
      _set.delete(item.value);
      item.options?.forEach((data) => {
        _set.delete(data.value);
      });
    } else {
      // If parent is not selected, add it and all its children
      _set.add(item.value);
      item.options?.forEach((data) => {
        _set.add(data.value);
      });
    }
    setDropdownValues(_set);
    onChange(Array.from(_set));
    setRender((prv) => !prv);
  };

  // Function to handle selection/deselection of child options
  const handleChildCheck = (item, childItem, clickedFromChips = false) => {
    const _set = dropdownValues;
    let options = item?.options || [];
    if (_set.has(childItem.value)) {
      _set.delete(childItem.value);
      const singleChildSelected = options.some((data) => {
        return _set.has(data.value);
      });

      //Parent remains selected even if no children are selected
      if (!singleChildSelected && clickedFromChips) {
        _set.delete(item.value);
      }
    } else {
      _set.add(childItem.value);
      const allChildSelected = options.every((data) => {
        return _set.has(data.value);
      });
      if (allChildSelected) {
        _set.add(item.value);
      }
    }
    setDropdownValues(_set); // Update the selected values
    onChange(Array.from(_set)); // Update the parent component with the selected values
    setRender((prv) => !prv); // Re-render the component to update the selected values
    if (clickedFromChips) {
      getLabelValueData(_set);
    }
  };

  // Function to handle focus loss and close the dropdown
  const closeFocus = () => {
    setFocus(false);
    setSearchKey("");
    setOpenID("");
    if (!dropdownValues.size && validateSelf) {
      setError(true);
    }
    getLabelValueData();
  };

  const getLabelValueData = (_dropdownValues = dropdownValues) => {
    if (typeof passLabelValueOptions === "function") {
      const labelValArr = [];
      if (_dropdownValues.size) {
        dropdownOptions.forEach((data) => {
          if (_dropdownValues.has(data.value)) {
            labelValArr.push({ label: data.label, value: data.value });
          }
          data.options.forEach((item) => {
            if (_dropdownValues.has(item.value)) {
              labelValArr.push({ label: item.label, value: item.value });
            }
          });
        });
      }
      passLabelValueOptions(labelValArr);
    }
  };

  return (
    <>
      {focus && (
        <div
          className="nested-dropdown-overlay"
          onClick={() => closeFocus()}
        ></div>
      )}
      <NestedDropdown
        className={`relative mb-24p nested-dropdown ${className} ${
          focus && "focus"
        }`}
        title={label}
      >
        <TextInput
          label={label}
          type={"text"}
          name={label}
          value={searchKey}
          placeholder={placeholder}
          className="mb-0"
          onChange={(e) => setSearchKey(e.target.value)}
          errorMessage={errorMessage}
          required={required}
          disable={disable}
          onFocus={() => setFocus(true)}
          SHOW_PLACEHOLDER={SHOW_PLACEHOLDER}
        />
        <DropDownIcon className="drop-arrow" />
        {error && validateSelf && (
          <div className="text-errorColor ondc-error-msg">
            {errorMessage || `Please enter valid info`}
          </div>
        )}
        <div className={`chips pt-4p ${disable && "disable"}`}>
          {dropdownOptions?.map((item) => {
            const isSelectedParent =
              dropdownValues.has(item.value) ||
              item?.options?.some((data) => dropdownValues.has(data.value));
            return isSelectedParent ? (
              <div className="flex flex-wrap gap-8p mt-8p">
                <span className="text-sm text-colorGrey">{item.label}: </span>
                {item.options?.map((child, i) => {
                  return (
                    dropdownValues.has(child.value) && (
                      <span
                        key={i}
                        className="flex pl-4p pr-2p py-[1px] rounded-[4px] text-sm text-colorDarkBlue bg-bgDarkBlue/10"
                      >
                        {child.label}
                        <span
                          className="ml-4p cursor-pointer shrink-0"
                          onClick={() => handleChildCheck(item, child, true)}
                        >
                          <CloseIcon width="18" height="18" />
                        </span>
                      </span>
                    )
                  );
                })}
              </div>
            ) : (
              <></>
            );
          })}
        </div>
        {focus && (
          <div className="nested-val-box">
            {dropdownOptions.map((item) => {
              const open = item.value === openID;
              const isSelectedParent = dropdownValues.has(item.value);
              return (
                !item.hide && (
                  <div key={item.value} className="px-12p parent-item">
                    <div className="relative py-10p pl-30p">
                      {item?.options?.length ? (
                        <div
                          className={`plus ${open && "open"}`}
                          onClick={() => openAccordian(item.value)}
                        >
                          <span className="line-1"></span>
                          <span className="line-2"></span>
                        </div>
                      ) : (
                        ""
                      )}
                      <CheckboxInput
                        className="flex text-sm"
                        name={`parentInput${item.value}`}
                        label={item.label}
                        checked={isSelectedParent}
                        value={item.value}
                        onChange={() => handleParentCheck(item)}
                      />
                    </div>
                    {open && (
                      <div className="child-item">
                        {item.options?.map((child) => {
                          const isSelectedChild = dropdownValues.has(
                            child.value
                          );
                          return (
                            !child.hide && (
                              <CheckboxInput
                                key={child.value}
                                className="flex text-sm"
                                name={`childInput${child.value}`}
                                label={child.label}
                                checked={isSelectedChild}
                                value={child.value}
                                onChange={() => handleChildCheck(item, child)}
                              />
                            )
                          );
                        })}
                      </div>
                    )}
                  </div>
                )
              );
            })}
          </div>
        )}
      </NestedDropdown>
    </>
  );
};

export default NestedDropdownInput;
