import React, { useEffect, useState } from "react";
import SubmitBtn from "../../../../common/submitBtn";
import SearchField from "../../../../common/FormsFields/SearchField";
import { isEmpty } from "../../../../utils/common";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";

const SearchBar = ({
  isSubmitted,
  setIsSubmitted,
  setSearchPayload,
  resetFilterData,
}) => {
  const [organisationDetails, setOrganisationDetails] = useState("");
  const [role, setRole] = useState("");
  const [domain, setDomain] = useState("");
  const [autoOrganisationDetails, setAutoOrganisationDetails] = useState([]);
  const [autoRole, setAutoRole] = useState([]);
  const [autoDomain, setAutoDomain] = useState([]);

  // Effect to handle form submission when inputs are empty
  useEffect(() => {
    if (!organisationDetails && !role && !domain && isSubmitted) {
      submitHandler();
      setIsSubmitted(false);
      resetFilterData();
    }
  }, [organisationDetails, role, domain, isSubmitted]);

  // Effect to fetch auto-complete suggestions when inputs change
  useEffect(() => {
    if (organisationDetails || role || domain) {
      getAutoComplete();
    }
  }, [organisationDetails, role, domain]);

  // Handler function to submit the search form
  const submitHandler = () => {
    resetFilterData();
    setIsSubmitted(true);
    let payload = {};

    // Add input values to payload if they are present
    if (organisationDetails) {
      payload.organisation = organisationDetails.toString();
    }
    if (role) {
      payload.role = role.toString();
    }
    if (domain) {
      payload.domain = domain.toString();
    }
    setSearchPayload(payload);
  };

  // Function to get auto-complete options from the server
  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(organisationDetails)) {
      payload.organisation = organisationDetails.toString();
    }
    if (!isEmpty(role)) {
      payload.role = role.toString();
    }
    if (!isEmpty(domain)) {
      payload.domain = domain.toString();
    }
    // Make API call to get auto-complete options
    const res = await apiCallPost(
      URLS.OUR_PARTICIPANT_SEARCH,
      payload,
      true,
      false
    );
    // Process the response and set auto-complete options
    if (res?.status === 200 && res?.data?.data) {
      if (!isEmpty(organisationDetails)) {
        let options = [];
        res?.data?.data?.organisation?.map((item) => {
          let obj = {
            searchX: item.id,
            searchY: item.organisation_name,
            searchZ: item.website_url,
          };
          options.push(obj);
        });
        setAutoOrganisationDetails(options); // Set auto-complete options for organisations
      }
      if (!isEmpty(role)) {
        let options = [];
        res?.data?.data?.role?.map((item) => {
          let obj = {
            searchX: item.role_name,
          };
          options.push(obj);
        });
        setAutoRole(options); // Set auto-complete options for roles
      }
      if (!isEmpty(domain)) {
        let options = [];
        res?.data?.data?.domain?.map((item) => {
          let obj = {
            searchX: item.category_name,
          };
          options.push(obj);
        });
        setAutoDomain(options); // Set auto-complete options for domains
      }
    }
  };

  return (
    <>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Search Network Players
      </div>
      <div className="flex flex-wrap gap-24p">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-24p flex-auto">
          <SearchField
            label="Organisation Details"
            className="infohubOffer"
            debouncedQuery={organisationDetails}
            setDebouncedQuery={setOrganisationDetails}
            setSearchKey={setOrganisationDetails}
            autoCompleteOptions={autoOrganisationDetails}
          />
          <SearchField
            label="Role"
            className="infohubOffer"
            debouncedQuery={role}
            setDebouncedQuery={setRole}
            setSearchKey={setRole}
            autoCompleteOptions={autoRole}
          />
          <SearchField
            label="Domain"
            className="infohubOffer"
            debouncedQuery={domain}
            setDebouncedQuery={setDomain}
            setSearchKey={setDomain}
            autoCompleteOptions={autoDomain}
          />
        </div>
        <div className="w-full xl:max-w-[200px]">
          <SubmitBtn
            type="button"
            name="Click to Search"
            onClickFunc={submitHandler}
            className={`${
              !(organisationDetails != "" || role != "" || domain != "") &&
              "disable"
            }`}
          />
        </div>
      </div>
    </>
  );
};

export default SearchBar;
