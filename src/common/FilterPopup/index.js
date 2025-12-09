import { useEffect, useState } from "react";
import { apiCallPost } from "../../utils/api";
import { allowKeys, checkValidation, isApiSuccess } from "../../utils/common";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";
import { makePayloadFieldsInJS, renderInputs } from "./utils";
import { useDispatch } from "react-redux";
import { selectedFilterSearch } from "../../redux/filterSearchPayload/filterSearchSlice";

const FilterPopup = ({
  closePopup,
  submitValues,
  inputs,
  setInputs,
  depandentPopup = false,
  updateFilterDropdownOptions = () => {},
  url = "",
  route = "",
  isAdmin,
  defaultPayloadForAPI = {},
  filterType = "",
  search = "",
}) => {
  const dispatch = useDispatch();
  const [filterInputs, setFilterInputs] = useState(inputs); // State variables for managing form data and error handling
  const [buyerOptionIsLoading, setBuyerOptionIsLoading] = useState(false); // Track loading state
  const [makePayload, setMakePayload] = useState({});

  useEffect(() => {
    // Effect to disable scrolling on body when popup is open
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  const checkEmpty = () => {
    // Function to check if form is empty
    const valuePresent = filterInputs.find((item) => item.value);
    return !valuePresent;
  };

  // Function to handle input changes
  const handleChange = async (e, index) => {
    const value = e.target ? e.target.value : e;
    let _filterInputs = filterInputs.map((a) => ({ ...a })); //Deep cloning
    const selectedObj = _filterInputs[index];
    selectedObj.value = value;

    if (selectedObj.setMinDateOfKey) {
      //setting min date of desired date input
      const indexOfObj = _filterInputs.findIndex(
        (item) => item.key === selectedObj?.setMinDateOfKey
      );
      const modifyingObj = _filterInputs[indexOfObj];
      modifyingObj.minDate = value;
      modifyingObj.value = "";
    }
    // Fetching data from API based on selected value
    if (depandentPopup && selectedObj?.apiEndpoint && selectedObj?.dependant) {
      let { payload } = makePayloadFieldsInJS([selectedObj]);

      if (allowKeys?.includes(selectedObj?.key)) {
        payload = {
          ...payload,
          [selectedObj?.key]: payload[selectedObj?.key]?.flat() || [],
        };
      }

      setMakePayload({ ...makePayload, ...payload });
      let _payload = { ...makePayload, ...payload };
      const data = await apiCallPost(
        selectedObj?.apiEndpoint,
        { ..._payload, ...defaultPayloadForAPI },
        true
      );

      if (isApiSuccess(data)) {
        const filterMetaData = data?.data?.data;
        _filterInputs = _filterInputs.map((input) => {
          const reset = selectedObj?.dependantKeys?.includes(input.key);
          const obj = {
            ...input,
            value: reset ? "" : input.value,
          };
          if (reset) {
            obj.options = filterMetaData[input?.fetchKey] || [];
          }
          return obj;
        });
      }
    }
    setFilterInputs(_filterInputs);
    checkForEmptyForm(_filterInputs);
  };
  // Function to check if form is empty
  const isEmpty = (value) => {
    let error = false;
    const type = typeof value;
    if (type === "object") {
      if (value instanceof Date) {
        error = !value;
      } else if (Array.isArray(value)) {
        error = value.length === 0;
      } else {
        error = Object.keys(value).length === 0;
      }
    } else {
      error = !value;
    }
    return error;
  };

  const checkForEmptyForm = (_filterInputs) => {
    // Function to check if form is empty
    const valuePresent = _filterInputs.find((item) => {
      return !isEmpty(item.value);
    });
    if (!valuePresent) return clearField();
  };

  // Function to check if submit button should be disabled
  const validateButton = () => {
    let errorPresent = false;
    const valuePresent = inputs.find((item) => item.value);
    const newValuePresent = filterInputs.find((item) => item.value);
    if (!valuePresent && !newValuePresent) return true;
    filterInputs.forEach((field) => {
      if (field.value) {
        if (checkValidation(field.validation, field.value)) {
          errorPresent = true;
        }
      }
    });
    return errorPresent;
  };
  // Function to clear form fields
  const clearField = () => {
    const _filterInputs = filterInputs.map((item) => {
      return { ...item, value: "", minDate: "" };
    });
    setFilterInputs(_filterInputs);
  };

  // Function to submit form data
  const submit = () => {
    const { payload, count } = makePayloadFieldsInJS(filterInputs);
    setInputs(filterInputs);
    submitValues(payload, count);
    if (filterType) {
      dispatch(
        selectedFilterSearch({
          type: filterType,
          payload: {
            filtersPayloadData: payload,
            search: search,
            filterInputsData: filterInputs,
            count: count,
          },
        })
      );
    }
    closePopup();
  };

  const loadBuyerOptions = (
    newInputValue,
    callback,
    fetchKey,
    searchKey = ""
  ) => {
    const debouncedFetchOptions = debounce(getBuyerOptions, 1000);
    debouncedFetchOptions(newInputValue, callback, fetchKey, searchKey);
  };

  const getBuyerOptions = async (
    inputValue = "",
    callback = () => {},
    fetchKey,
    searchKey = ""
  ) => {
    setBuyerOptionIsLoading(true);
    let payload = {};

    if (searchKey) {
      payload = { ...defaultPayloadForAPI, [searchKey]: inputValue };
    } else {
      payload = { ...defaultPayloadForAPI, ["search"]: inputValue };
    }

    const response = await apiCallPost(url, payload, true, true);
    setBuyerOptionIsLoading(false);
    if (response?.status === 200 && response?.data?.status === "success") {
      let data = response?.data?.data || [];
      if (!inputValue) {
        updateFilterDropdownOptions(data);
      }
      callback(data[fetchKey]);
      return data[fetchKey];
    }
    callback([]);
    return [];
  };

  let debounceTimerRef = "";
  const debounce = (func, delay) => {
    return (...args) => {
      if (debounceTimerRef) {
        clearTimeout(debounceTimerRef);
      }
      debounceTimerRef = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  return (
    <>
      <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
        <div className="shadow-lightGrey bg-colorWhite top-0 transform-none w-[348px] flex fixed right-0 h-screen md:pb-[0px] pb-[10vh]">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-14p">
              <div className="font-bold text-xl text-color[#252C32] relative">
                Filter
              </div>
              <div className="cursor-pointer" onClick={closePopup}>
                <CloseIcon />
              </div>
            </div>
            <div className="px-24p pt-10p overflow-y-auto flex-auto">
              {filterInputs?.map((data, index) => {
                return renderInputs(
                  data,
                  index,
                  handleChange,
                  route,
                  loadBuyerOptions,
                  buyerOptionIsLoading,
                  isAdmin
                );
              })}
            </div>
            <div className="p-24p">
              <SubmitBtn
                type="submit"
                onClickFunc={() => submit()}
                name="Apply"
                className={`mb-1 ${validateButton() && "disable"}`}
              />
              <SubmitBtn
                type="submit"
                onClickFunc={() => clearField()}
                name="Clear"
                className={` button-outline ${checkEmpty() && "disable"}`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPopup;
