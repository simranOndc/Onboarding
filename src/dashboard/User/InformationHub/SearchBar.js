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
  const [searchOfferId, setSearchOfferId] = useState("");
  const [autoCompleteOfferId, setAutoCompleteOfferId] = useState([]);
  const [completeOfferIdQuery, setCompleteOfferIdQuery] = useState("");
  const [searchOfferName, setSearchOfferName] = useState("");
  const [autoCompleteOfferName, setAutoCompleteOfferName] = useState([]);
  const [completeOfferNameQuery, setCompleteOfferNameQuery] = useState("");

  // Effect to fetch autocomplete options for organisation details when debouncedQuery changes
  useEffect(() => {
    if (debouncedQuery) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Effect to fetch autocomplete options for offer IDs when completeOfferIdQuery changes
  useEffect(() => {
    if (completeOfferIdQuery) {
      getAutoCompleteOffer();
    }
  }, [completeOfferIdQuery]);

  // Effect to fetch autocomplete options for offer names when completeOfferNameQuery changes
  useEffect(() => {
    if (completeOfferNameQuery) {
      getAutoCompleteName();
    }
  }, [completeOfferNameQuery]);

  // Effect to reset search payload and filter data when no search queries are active and form is submitted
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
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.NP_OFFER_ORGANISATIONDETAILS,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.organisationDetails?.map((item) => {
        let obj = {
          searchX: item.organisation_name,
          searchY: item.organisation_id,
          searchZ: item.website_url,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  // Function to fetch autocomplete options for offer IDs
  const getAutoCompleteOffer = async () => {
    let payload = {};
    if (!isEmpty(completeOfferIdQuery)) {
      payload.search = completeOfferIdQuery;
    }

    const res = await apiCallPost(URLS.NP_OFFER_DETAILS, payload, true, false);
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.offerDetails?.map((item) => {
        let obj = {
          searchX: item.offer_id,
        };
        options.push(obj);
      });
      setAutoCompleteOfferId(options);
    }
  };

  // Function to fetch autocomplete options for offer names
  const getAutoCompleteName = async () => {
    let payload = {};
    if (!isEmpty(completeOfferNameQuery)) {
      payload.search = completeOfferNameQuery;
    }

    const res = await apiCallPost(URLS.NP_OFFER_DETAILS, payload, true, false);

    if (res?.status === 200 && res?.data?.data) {
      let options = [];

      res?.data?.data?.offerDetails?.map((item) => {
        let obj = {
          searchX: item.offer_name,
        };
        options.push(obj);
      });
      setAutoCompleteOfferName(options);
    }
  };

  // Handler function to submit search form
  const submitHandler = () => {
    setIsSubmitted(true);
    resetFilterData();
    setSearchpaylod({
      organisationSearch: searchKey || debouncedQuery,
      id: String(searchOfferId || completeOfferIdQuery),
      offerName: searchOfferName || completeOfferNameQuery,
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
            label="Offers ID"
            className="infohubOffer"
            setSearchKey={setSearchOfferId}
            debouncedQuery={completeOfferIdQuery}
            setDebouncedQuery={setCompleteOfferIdQuery}
            autoCompleteOptions={autoCompleteOfferId}
            searchCharacter={1}
          />
          <SearchField
            label="Offer Name"
            className="infohubOffer"
            setSearchKey={setSearchOfferName}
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
