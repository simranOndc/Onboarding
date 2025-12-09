// React and library imports
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { setOrganisationDetails } from "../../../redux/signUpDetails/signUpDetailsSlice";
import { apiCallPost } from "../../../utils/api";
import {
  alphaNumericPatternSpace,
  INDIAN_COUNTRY_CODE,
  INDIAN_COUNTRY_FULL_NAME,
  isEmpty,
  PANPattern,
  pattern,
  pincodePattern,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import DateInput from "../../FormsFields/DateInput/DateInput";
import DropdownInput from "../../FormsFields/DropdownInput";
import TextInput from "../../FormsFields/TextInput/TextInput";
import DropDownIcon from "../../icons/DropDownIcon";
import SubmitBtn from "../../submitBtn";
import ContryListingModal from "../ContryListingModal";
import { tailwindClasses } from "../tailwindClasses";

const INDIAN_COUNTRY_Val = {
  value: INDIAN_COUNTRY_CODE,
  label: INDIAN_COUNTRY_FULL_NAME,
};

// Main component for organisation details form
const OrganisationDetails = ({
  className,
  increaseStep = () => {},
  decreaseStep = () => {},
  setIsRoleScreen = () => {},
  signUpDetails,
}) => {
  const dispatch = useDispatch();

  const [dropdownOptions, setDropdownOptions] = useState({});
  const [stateList, setStateList] = useState([]);
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [orgDetails, setOrgDetails] = useState(
    !isEmpty(signUpDetails?.organisation_details)
      ? signUpDetails?.organisation_details
      : {
          country_id: INDIAN_COUNTRY_Val,
        }
  );
  const { loginContainer, fieldWrap, fields, getStartedBtn } = tailwindClasses;

  // Fetch dropdown data and state list on mount
  useEffect(() => {
    fetchData();
    getStates(INDIAN_COUNTRY_Val.value);
  }, []);

  // Fetch dropdown options for form fields
  const fetchData = async () => {
    const Basic_dropdown_response = await apiCallPost(
      URLS.GET_PROFILE_BASIC_INFO_DROPDOWN,
      {},
      true
    );

    let data = Basic_dropdown_response.data.data;
    setDropdownOptions(data);
  };

  // Fetch state list based on country id
  const getStates = async (country_id) => {
    const payload = {
      countryId: country_id,
    };
    const data = await apiCallPost(URLS.POST_STATE_LISTING, payload, true);
    if (data.data.status === "success") {
      setStateList(data.data.data);
    } else {
      setStateList([]);
    }
  };

  // Handle input changes for all fields
  const handleChange = (value, label) => {
    setOrgDetails((prevDetails) => ({
      ...prevDetails,
      [label]: value,
    }));
  };

  // Validate the form fields and return true if valid
  const validateForm = (orgDetails, showPAN) => {
    // Required fields
    const requiredFields = [
      "organisation_name",
      "website_url",
      "address",
      "town",
      "city",
      "pin_code",
      "how_you_find_us",
      "country_id",
    ];
    // Check all required fields are filled
    for (let field of requiredFields) {
      if (isEmpty(orgDetails[field])) {
        return false;
      }
    }
    // PAN/TIN validation
    if (showPAN) {
      if (
        !PANPattern.test(orgDetails.pan_number) ||
        !orgDetails?.state_id?.value
      ) {
        return false;
      }
    } else if (
      !alphaNumericPatternSpace.test(orgDetails.tin_number) ||
      !orgDetails?.tin_number?.trim() ||
      !orgDetails?.state_id
    ) {
      return false;
    }

    // Pin code validation (assuming Indian pincode)
    if (
      !pincodePattern.test(orgDetails.pin_code) ||
      !pattern.test(orgDetails.website_url) ||
      !orgDetails?.year_of_incorporation
    )
      return false;

    return true;
  };

  // Determine if PAN should be shown based on country
  const showPAN = orgDetails?.country_id?.value === INDIAN_COUNTRY_Val.value;

  // Memoized form validation result
  const isFormValid = useMemo(() => {
    return orgDetails ? validateForm(orgDetails, showPAN) : false;
  }, [orgDetails, showPAN]);

  // Submit form and dispatch data to redux
  const submitForm = () => {
    dispatch(setOrganisationDetails(orgDetails));
    increaseStep();
  };

  return (
    <div className={`${className} ${loginContainer}`}>
      <div className="title text-[24px] font-semibold text-[#1F2937] mb-[24px] mt-[32px]">
        Tell us about your organisation
      </div>
      <div className="">
        <TextInput
          className=""
          label="Name of your organisation"
          validationType="name"
          value={orgDetails.organisation_name || ""}
          onChange={(e) => handleChange(e.target.value, "organisation_name")}
          required={true}
          disable={false}
          SHOW_PLACEHOLDER={false}
          errorMessage="Please enter valid Name of your organisation"
        />
      </div>
      <div className={fieldWrap}>
        <div className={`mr-[2%] ${fields}`}>
          <TextInput
            className=""
            label="Website URL"
            value={orgDetails.website_url || ""}
            onChange={(e) => handleChange(e.target.value, "website_url")}
            validationType="url"
            required={true}
            disable={false}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please enter valid Website URL"
          />
        </div>
        <div className={fields}>
          <DateInput
            name="Year of Incorporation"
            passDateToComponent={(e) =>
              handleChange(e, "year_of_incorporation")
            }
            selectedDate={
              orgDetails.year_of_incorporation
                ? new Date(orgDetails.year_of_incorporation)
                : ""
            }
            classParent=""
            validationType={"date"}
            showYearPicker={true}
            dateFormat="yyyy"
            errorMessage="Please select a valid Year"
            required={true}
            maxDate={new Date()}
            SHOW_PLACEHOLDER={false}
            minDate={new Date(moment().subtract(200, "years"))}
          />
        </div>
      </div>
      <div className="mb-[24px] flex">
        Registered Address for&nbsp;
        <div className="uppercase relative">
          {orgDetails?.country_id?.label}&nbsp;
          <span
            className="cursor-pointer"
            onClick={() => setShowCountryModal(!showCountryModal)}
          >
            <DropDownIcon color="#00AEEF" className="align-bottom" />
          </span>
          {showCountryModal && (
            <ContryListingModal
              data={dropdownOptions?.countries || []}
              setOrgDetails={setOrgDetails}
              selectedValue={orgDetails?.country_id}
              closeModal={() => setShowCountryModal(false)}
            />
          )}
        </div>
      </div>
      <div className={fieldWrap}>
        <div className={`mr-[2%] ${fields}`}>
          <TextInput
            className=""
            label="Billing/Street/Area"
            validationType="name"
            value={orgDetails.address || ""}
            onChange={(e) => handleChange(e.target.value, "address")}
            required={true}
            disable={false}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please enter valid Billing/Street/Area"
          />
        </div>
        <div className={fields}>
          <TextInput
            className=""
            label="Locality/Town"
            validationType="name"
            value={orgDetails.town || ""}
            onChange={(e) => handleChange(e.target.value, "town")}
            required={true}
            disable={false}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please enter valid Locality/Town"
          />
        </div>
      </div>
      <div className={fieldWrap}>
        <div className={`mr-[2%] ${fields}`}>
          <TextInput
            className=""
            label="City/District"
            validationType="name"
            value={orgDetails.city || ""}
            onChange={(e) => handleChange(e.target.value, "city")}
            required={true}
            disable={false}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please enter valid City/District"
          />
        </div>
        <div className={fields}>
          <TextInput
            className=""
            label="Pin Code"
            validationType="pincode"
            value={orgDetails.pin_code || ""}
            onChange={(e) => handleChange(e.target.value, "pin_code")}
            required={true}
            disable={false}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please enter valid Pin Code"
          />
        </div>
      </div>
      <div className="">
        {orgDetails?.country_id?.value === INDIAN_COUNTRY_Val?.value ? (
          <DropdownInput
            title="State"
            name="state_id"
            placeholder="State"
            value={orgDetails.state_id || ""}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "state_id")
            }
            options={stateList}
            required={true}
            validateSelf={true}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please select State"
          />
        ) : (
          <TextInput
            className=""
            label="State"
            validationType="name"
            value={orgDetails.state_id || ""}
            onChange={(e) => handleChange(e.target.value, "state_id")}
            required={true}
            disable={false}
            SHOW_PLACEHOLDER={false}
            errorMessage="Please enter valid State"
          />
        )}
      </div>
      <div
        className={`${fieldWrap} mb-[24px] md:mb-[0px] border border-1 p-[12px] rounded-[8px] md:border-0 md:p-0 `}
      >
        <div className={`mr-[2%] ${fields} md:mb-0`}>
          {showPAN ? (
            <TextInput
              label="PAN for Organisation"
              validationType={"pan"}
              value={orgDetails.pan_number || ""}
              onChange={(e) =>
                handleChange(e.target.value.toUpperCase(), "pan_number")
              }
              required={true}
              disable={false}
              SHOW_PLACEHOLDER={false}
              errorMessage="Please enter valid PAN for Organisation"
            />
          ) : (
            <TextInput
              label="TIN for Organisation"
              validationType={"alphaWithSpace"}
              value={orgDetails.tin_number || ""}
              onChange={(e) => handleChange(e.target.value, "tin_number")}
              required={true}
              disable={false}
              maxLength={50}
              SHOW_PLACEHOLDER={false}
              errorMessage="Please enter valid TIN for Organisation"
            />
          )}
        </div>
      </div>
      <div>
        <DropdownInput
          name="how_you_find_us"
          title="How did you hear about us?"
          placeholder="How did you hear about us?"
          classNamePrefix="media-options"
          value={orgDetails.how_you_find_us || ""}
          onChange={(selectedOption) =>
            handleChange(selectedOption, "how_you_find_us")
          }
          options={dropdownOptions?.how_you_find_us || []}
          required={true}
          validateSelf={true}
          SHOW_PLACEHOLDER={false}
          errorMessage="Please select How did you hear about us?"
        />
      </div>
      <div className="flex justify-center items-center  sticky bottom-0 bg-[#fff] left-[0] right-[0] ml-[-12px] mr-[-12px] md:ml-[-42px] md:mr-[-42px] pt-[24px] pb-[24px] border-t border-[#0000000f] z-[10]">
        <div className="flex flex-wrap w-[calc(100%-88px)] justify-between">
          <SubmitBtn
            name="Previous"
            type="button"
            className={`mr-[24px] w-full !max-w-[100%] ${getStartedBtn}`}
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
            onClickFunc={() => {
              decreaseStep();
              setIsRoleScreen(true);
            }}
            submitOnEnter={false}
          />
          <SubmitBtn
            name="Continue"
            type="button"
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
            className={`w-full !max-w-[100%] ${getStartedBtn} ${
              isFormValid ? "" : "disable pointer-events-none"
            }`}
            onClickFunc={() => isFormValid && submitForm()}
            submitOnEnter={false}
          />
        </div>
      </div>
    </div>
  );
};

export default OrganisationDetails;
