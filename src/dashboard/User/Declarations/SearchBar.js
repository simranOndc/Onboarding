import React, { useEffect, useState } from "react";
import SearchField from "../../../common/FormsFields/SearchField";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const SearchBar = ({
  setSearchpaylod,
  isSubmitted,
  setIsSubmitted,
  resetFilterData,
}) => {
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [searchOfferId, setsearchOfferId] = useState("");
  const [autoCompleteOfferId, setAutoCompleteOfferId] = useState([]);
  const [completeOfferIdQuery, setCompleteOfferIdQuery] = useState("");
  const [searchOfferName, setsearchOfferName] = useState("");
  const [autoCompleteOfferName, setAutoCompleteOfferName] = useState([]);
  const [completeOfferNameQuery, setCompleteOfferNameQuery] = useState("");

  // Effect to fetch autocomplete options for organisation details when debounced query changes
  useEffect(() => {
    if (debouncedQuery) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Effect to fetch autocomplete options for role details when debounced query changes
  useEffect(() => {
    if (completeOfferIdQuery) {
      getAutoCompleteOffer();
    }
  }, [completeOfferIdQuery]);

  // Effect to fetch autocomplete options for domain details when debounced query changes
  useEffect(() => {
    if (completeOfferNameQuery) {
      getAutoCompleteName();
    }
  }, [completeOfferNameQuery]);

  // Effect to reset the search payload and filter data if all queries are empty and the form is submitted
  useEffect(() => {
    if (
      !debouncedQuery &&
      !completeOfferIdQuery &&
      !completeOfferNameQuery &&
      isSubmitted
    ) {
      setSearchpaylod("");
      setIsSubmitted(false);
      resetFilterData();
    }
  }, [
    debouncedQuery,
    completeOfferIdQuery,
    completeOfferNameQuery,
    isSubmitted,
  ]);

  // Function to fetch autocomplete options for organisation details
  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.organisation = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.NP_DECLARATION_PREDICT,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.organisation?.map((item) => {
        let obj = {
          searchX: item.organisation_name,
          searchY: item.id,
          searchZ: item.website_url,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  // Function to fetch autocomplete options for role details
  const getAutoCompleteOffer = async () => {
    let payload = {};
    if (!isEmpty(completeOfferIdQuery)) {
      payload.role = completeOfferIdQuery;
    }

    const res = await apiCallPost(
      URLS.NP_DECLARATION_PREDICT,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.role?.map((item) => {
        let obj = {
          searchX: item.role_name,
        };
        options.push(obj);
      });
      setAutoCompleteOfferId(options);
    }
  };

  // Function to fetch autocomplete options for domain details
  const getAutoCompleteName = async () => {
    let payload = {};
    if (!isEmpty(completeOfferNameQuery)) {
      payload.domain = completeOfferNameQuery;
    }

    const res = await apiCallPost(
      URLS.NP_DECLARATION_PREDICT,
      payload,
      true,
      false
    );

    if (res?.status === 200 && res?.data?.data) {
      let options = [];

      res?.data?.data?.domain?.map((item) => {
        let obj = {
          searchX: item.category_name,
        };
        options.push(obj);
      });
      setAutoCompleteOfferName(options);
    }
  };

  // Handler for the form submission
  const submitHandler = () => {
    setIsSubmitted(true);
    resetFilterData();
    setSearchpaylod({
      organisation: searchKey || debouncedQuery,
      role: String(searchOfferId || completeOfferIdQuery),
      domain: searchOfferName || completeOfferNameQuery,
    });
  };

  return (
    <>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Search Network Players
      </div>
      <div className="flex flex-wrap gap-24p">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-24p flex-auto">
          <SearchField
            label="Organisation Details"
            className="infohubOffer"
            setSearchKey={setSearchKey}
            debouncedQuery={debouncedQuery}
            setDebouncedQuery={setDebouncedQuery}
            autoCompleteOptions={autoCompleteOptions}
            searchCharacter={1}
          />
          <SearchField
            label="Role"
            className="infohubOffer"
            setSearchKey={setsearchOfferId}
            debouncedQuery={completeOfferIdQuery}
            setDebouncedQuery={setCompleteOfferIdQuery}
            autoCompleteOptions={autoCompleteOfferId}
            searchCharacter={1}
          />
          <SearchField
            label="Domain"
            className="infohubOffer"
            setSearchKey={setsearchOfferName}
            debouncedQuery={completeOfferNameQuery}
            setDebouncedQuery={setCompleteOfferNameQuery}
            autoCompleteOptions={autoCompleteOfferName}
            searchCharacter={1}
          />
        </div>
        <div className="w-full sm:max-w-[200px]">
          <SubmitBtn
            type="button"
            name="Click to Search"
            onClickFunc={submitHandler}
            className={`${
              !debouncedQuery &&
              !completeOfferIdQuery &&
              !completeOfferNameQuery &&
              "disable"
            }`}
          />
        </div>
      </div>
    </>
  );
};

export default SearchBar;
