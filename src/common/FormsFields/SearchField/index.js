import { useEffect, useRef, useState } from "react";
import { isEmpty } from "../../../utils/common";
import CloseIcon from "../../icons/CloseIcon";
import SearchIcon from "../../icons/SearchIcon";
import TextInput from "../TextInput/TextInput";
import { selectedFilterSearch } from "../../../redux/filterSearchPayload/filterSearchSlice";
import { useDispatch } from "react-redux";

const SearchField = (props) => {
  const {
    setSearchKey = () => {}, // Function to set the search key
    debouncedQuery, // Debounced search query
    setDebouncedQuery = () => {}, // Function to set the debounced search query
    autoCompleteOptions, // Auto complete options
    label, // Label for the search field
    className, // Class name for the search field
    resetSearch, // Reset search
    type = "",
    isAdmin = false,
    selectFilterSearchData = {},
  } = props;

  // Refs and state variables for managing input value, focus, and autocomplete suggestions
  const ref = useRef();
  const [value, setValue] = useState(debouncedQuery || ""); // State variable for managing input value
  const [isAutoList, setIsAutoList] = useState(true); // State variable for managing autocomplete list
  const [eventKey, setEventKey] = useState(""); // State variable for managing key events
  const [isFocused, setIsFocused] = useState(false); // State variable for managing focus
  const [autoSuggest, setAutoSuggest] = useState([]); // State variable for managing autocomplete suggestions
  const dispatch = useDispatch();

  // Update autocomplete suggestions when autoCompleteOptions change
  useEffect(() => {
    setAutoSuggest(autoCompleteOptions);
  }, [autoCompleteOptions]);

  // Reset search input when resetSearch prop changes
  useEffect(() => {
    setValue(debouncedQuery || "");
    setDebouncedQuery("");
    setSearchKey("");
  }, [resetSearch]);

  // Handle search input changes and trigger autocomplete suggestions
  const searchList = (e) => {
    setIsAutoList(true);
    const value = e.target.value;
    setValue(value);
  };

  // Close the autocomplete list if clicked outside of it
  useEffect(() => {
    const checkIfClickedOutside = (e) => {
      // If the menu is open and the clicked target is not within the menu,
      // then close the menu
      if (
        !isEmpty(value) &&
        isAutoList &&
        ref.current &&
        !ref.current.contains(e.target)
      ) {
        setIsAutoList(false);
      }
    };

    document.addEventListener("mousedown", checkIfClickedOutside);

    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", checkIfClickedOutside);
    };
  }, [isAutoList, value]);

  // Debounce the input value and trigger search after a delay
  useEffect(() => {
    if (autoSuggest?.length) {
      setAutoSuggest([]);
    }
    let debounceTimer = setTimeout(() => {
      if (value?.length > 0) {
        if (type) {
          // Dispatch an action to update the filter search payload in Redux
          dispatch(
            selectedFilterSearch({
              // Set the type based on whether the user is an admin
              type: isAdmin
                ? "issueResolFiltSearchAdmin"
                : "issueResolFiltSearchNP",
              // Update the payload with the current filter search data and the new search query
              payload: {
                ...selectFilterSearchData, // Spread existing filter search data
                ["search"]: value?.trim(), // Update the search field with the debounced query
              },
            })
          );
        } else {
          setDebouncedQuery(value?.trim());
        }
      }
    }, 2000); // Adjust the debounce time (in milliseconds) as needed

    return () => clearTimeout(debounceTimer);
  }, [value]);

  // Select the first item from the autocomplete list or set the search key to the input value
  const selectFirstItem = () => {
    if (autoSuggest?.length && debouncedQuery) {
      setValue(debouncedQuery);
      setSearchKey(debouncedQuery?.trim());
    } else if (value?.length > 0) {
      setSearchKey(value?.trim());
      setValue(value);
    }
  };

  // Handle Backspace key event to clear search input
  useEffect(() => {
    if (eventKey === "Backspace" && isEmpty(value)) {
      handleSearchRemove();
    }
  }, [eventKey, value]);

  // Handle keydown events for Backspace and Enter keys
  const keyDownHandler = (event) => {
    if (!isFocused) return;
    if (event.key === "Backspace") {
      setEventKey(event.key);
    }
    if (event.key === "Enter") {
      setIsAutoList(false);
      selectFirstItem();
    }
  };

  // Attach keydown event listener when the input is focused
  useEffect(() => {
    if (!isFocused) return;
    document.addEventListener("keydown", keyDownHandler);
    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [autoSuggest, value, isFocused]);

  const handleSearchRemove = () => {
    setAutoSuggest([]);
    if (type) {
      // Dispatch an action to update the filter search payload in Redux
      dispatch(
        selectedFilterSearch({
          // Set the type based on whether the user is an admin
          type: isAdmin
            ? "issueResolFiltSearchAdmin"
            : "issueResolFiltSearchNP",
          // Update the payload with the current filter search data and the new search query
          payload: {
            ...selectFilterSearchData, // Spread existing filter search data
            ["search"]: "", // Update the search field with the debounced query
          },
        })
      );
    } else {
      setDebouncedQuery("");
    }
    setSearchKey("");
    setValue("");
    setIsAutoList(false);
  };

  // Handle selection of an item from the autocomplete list
  const selectListData = (data) => {
    setValue(data);
    if (Number.isInteger(data)) {
      setSearchKey(data);
    } else {
      setSearchKey(data?.trim());
    }
    setIsAutoList(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <TextInput
          className={` ${className} min-w-[200px] md:min-w-[240px] usrList`}
          label={label}
          name="search-input"
          type="text"
          validationType=""
          value={value}
          onChange={searchList}
          error={false}
          required={false}
          onBlur={() => setIsFocused(false)}
          onFocus={() => setIsFocused(true)}
        />
        <span className="input-search-icon flex absolute right-[12px] top-[50%] translate-y-[-50%] cursor-pointer">
          {debouncedQuery?.length > 0 ? (
            <span className="flex" onClick={handleSearchRemove}>
              <CloseIcon width="20" height="20" color="#838383" />
            </span>
          ) : (
            <SearchIcon />
          )}
        </span>
      </div>
      {isAutoList && debouncedQuery?.length > 2 && (
        <ul
          ref={ref}
          className="userSearchList mt-[3px] border border-colorGrey/20 absolute w-full z-[11] bg-white top-44p"
        >
          {(autoSuggest || [])?.map((option, index) => (
            <li
              className="p-10p cursor-pointer text-sm border border-t-0 border-x-0 border-colorGrey/20"
              key={index}
              onClick={() =>
                selectListData(
                  option?.searchS ? option?.searchS : option?.searchX
                )
              }
            >
              {option?.searchX && (
                <p className="text-colorGrey">{option?.searchX}</p>
              )}
              {option?.searchY && (
                <p className="text-colorDarkGrey">{option?.searchY}</p>
              )}
              {option?.searchZ && (
                <p className="text-colorDarkGrey">{option?.searchZ}</p>
              )}
              {option?.searchU && (
                <p className="text-colorDarkGrey">{option?.searchU}</p>
              )}
              {option?.searchV && (
                <p className="text-colorDarkGrey">{option?.searchV}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchField;
