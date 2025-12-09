import { useEffect, useState } from "react";
import SearchField from "../../../../common/FormsFields/SearchField";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";

const SearchBar = ({ setSearchpaylod, getFilterMetaData, filterMeta }) => {
  const initialRestState = {
    state: [],
    city: [],
    panIndia: false,
  };

  const [searchKey, setSearchKey] = useState(""); //Organisation Name
  const [debouncedQuery, setDebouncedQuery] = useState(""); //Organisation Name
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]); //Organisation Name
  const [searchDomian, setSearchDomian] = useState(""); // for domain
  const [autoCompleteDomain, setAutoCompleteDomain] = useState([]); // for domian
  const [domainDebouncedQuery, setDomainDebouncedQuery] = useState(""); // for domain
  const [restState, setRestState] = useState(initialRestState);

  // Effect to fetch autocomplete options for Organisation Name
  useEffect(() => {
    if (debouncedQuery) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Effect to fetch autocomplete options for Domain
  useEffect(() => {
    if (domainDebouncedQuery) {
      getAutoCompleteDomain();
    }
  }, [domainDebouncedQuery]);

  // Effect to clear search payload if all filters are cleared
  useEffect(() => {
    if (
      !debouncedQuery &&
      !domainDebouncedQuery &&
      !restState.panIndia &&
      restState.city.length < 1 &&
      restState.state.length < 1
    ) {
      setSearchpaylod("");
    }
  }, [debouncedQuery, domainDebouncedQuery, restState]);

  // Fetch autocomplete options for Organisation Name from API
  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.organisation_name = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.ADMIN_NP_MERCHANTLIST,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item?.organization_name,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  // Fetch autocomplete options for Domain from API
  const getAutoCompleteDomain = async () => {
    let payload = {};
    if (!isEmpty(domainDebouncedQuery)) {
      payload.domain = domainDebouncedQuery;
    }

    const res = await apiCallPost(URLS.NP_MERCHENT_META, payload, true, false);
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.domainList?.map((item) => {
        let obj = {
          searchX: item?.label,
        };
        options.push(obj);
      });
      setAutoCompleteDomain(options);
    }
  };

  // Handler for changes in dropdown or checkbox inputs
  const changeHandler = (name, value) => {
    setRestState((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    if (name == "state") {
      getFilterMetaData([value.value]);
      setRestState((prev) => ({
        ...prev,
        city: [],
      }));
    }
    if (name == "panIndia") {
      setRestState((prev) => ({
        ...prev,
        state: [],
        city: [],
      }));
    }
  };

  // Handler for form submission
  const submitHandler = () => {
    let payload = {
      is_pan: restState.panIndia ? 1 : 0,
    };
    if (searchKey || debouncedQuery) {
      payload["organisation_name"] = searchKey || debouncedQuery;
    }
    if (searchDomian || domainDebouncedQuery) {
      payload["domain"] = searchDomian || domainDebouncedQuery;
    }

    if (restState?.state?.label) {
      payload["states"] = [restState?.state?.value];
    }
    if (restState?.city?.label) {
      payload["cities"] = [restState?.city?.value];
    }
    setSearchpaylod(payload);
  };

  return (
    <>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Search in sellers who want to join
      </div>
      <div className="flex flex-wrap lg:flex-nowrap gap-x-24p">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-x-24p lg:w-4/5">
          <div className=" mb-24p">
            <SearchField
              label="Organisation Name"
              className="infohubOffer"
              setSearchKey={setSearchKey}
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
              autoCompleteOptions={autoCompleteOptions}
              searchCharacter={1}
            />
          </div>
          <div className=" mb-24p">
            <SearchField
              label="Domian"
              className="infohubOffer"
              setSearchKey={setSearchDomian}
              debouncedQuery={domainDebouncedQuery}
              setDebouncedQuery={setDomainDebouncedQuery}
              autoCompleteOptions={autoCompleteDomain}
              searchCharacter={1}
            />
          </div>
          <DropdownInput
            name="Area of Operation (State)"
            placeholder="Area of Operation (State)"
            title="Area of Operation (State)"
            value={restState.state}
            options={filterMeta?.statesData}
            className={restState.panIndia ? "disable" : ""}
            onChange={(selectedOption) =>
              changeHandler("state", selectedOption)
            }
          />
          <DropdownInput
            name="Area of Operation (City)"
            placeholder="Area of Operation (City)"
            title="Area of Operation (City)"
            value={restState.city}
            options={filterMeta?.citiesList}
            className={restState.panIndia ? "disable" : ""}
            onChange={(selectedOption) => changeHandler("city", selectedOption)}
          />
        </div>
        <div className="w-full lg:w-1/5 flex flex-wrap items-stretch">
          <CheckboxInput
            name="abc"
            label="ALl States/Cities"
            checked={restState.panIndia}
            onChange={(e) => changeHandler("panIndia", e.target.checked)}
            className="w-full mb-24p text-blue"
            infoIcon={true}
            submitBtn={true}
          />
          <div className="w-full">
            <SubmitBtn
              type="button"
              name="Click to Search"
              onClickFunc={submitHandler}
              className={`${
                !debouncedQuery?.trim() &&
                !domainDebouncedQuery?.trim() &&
                !restState.panIndia &&
                restState.city.length < 1 &&
                restState.state.length < 1 &&
                "disable"
              }`}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchBar;
