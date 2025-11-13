import React, { useEffect, useState } from "react";
import SubmitBtn from "../../../common/submitBtn";
import SearchField from "../../../common/FormsFields/SearchField";
import { isEmpty } from "../../../utils/common";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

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

  useEffect(() => {
    if (!organisationDetails && !role && !domain && isSubmitted) {
      submitHandler();
      setIsSubmitted(false);
      resetFilterData();
    }
  }, [organisationDetails, role, domain, isSubmitted]);

  useEffect(() => {
    if (organisationDetails || role || domain) {
      getAutoComplete();
    }
  }, [organisationDetails, role, domain]);

  const submitHandler = () => {
    resetFilterData();
    setIsSubmitted(true);
    let payload = {};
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

    const res = await apiCallPost(
      URLS.ADMIN_SEARCH_AUTO_LIST,
      payload,
      true,
      false
    );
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
        setAutoOrganisationDetails(options);
      }
      if (!isEmpty(role)) {
        let options = [];
        res?.data?.data?.role?.map((item) => {
          let obj = {
            searchX: item.role_name,
          };
          options.push(obj);
        });
        setAutoRole(options);
      }
      if (!isEmpty(domain)) {
        let options = [];
        res?.data?.data?.domain?.map((item) => {
          let obj = {
            searchX: item.category_name,
          };
          options.push(obj);
        });
        setAutoDomain(options);
      }
    }
  };

  return (
    <>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Search NP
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
