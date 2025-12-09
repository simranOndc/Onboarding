import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { apiCallPost } from "../../utils/api";
import {
  emailPattern,
  INDIAN_CODE_LABEL,
  INDIAN_MOBILE_CODE,
  isValidMob,
} from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CheckboxInput from "../FormsFields/CheckboxInput/CheckboxInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import InternationalMobile from "../InternationalMobile";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

// Initial representative details state
const initialRepDetals = {
  first_name: "",
  last_name: "",
  email: "",
  mobile: "",
  mobile_country_code: { label: "", value: "" },
};
// SecondScreen Component
const SecondScreen = ({ setFormStep, info_2, formStep, setInfoDetals }) => {
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Get user data from Redux store
  const [repDetals, setRepDetals] = useState(initialRepDetals); // State for representative details
  const [isChecked, setIsChecked] = useState(false); // State for checkbox
  const [error, setError] = useState(false);
  const [countryCode, setCountryCode] = useState({
    label: `${INDIAN_CODE_LABEL} ${INDIAN_MOBILE_CODE}`,
    value: INDIAN_MOBILE_CODE,
  });

  // Effect to set representative details from info_2 if available
  useEffect(() => {
    if (info_2 && Object.values(info_2)?.length >= 1 && formStep > 2) {
      setRepDetals({
        first_name: info_2?.first_name,
        last_name: info_2?.last_name,
        email: info_2?.email?.trim(),
        mobile: info_2?.mobile?.trim(),
      });
    }
  }, [info_2, formStep]);
  // Effect to set checkbox state from info_2
  useEffect(() => {
    if (info_2?.use_same_user) {
      setIsChecked(info_2?.use_same_user);
    }
  }, [info_2?.use_same_user, formStep]);

  // Function to handle input changes
  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setRepDetals((prv) => {
      return { ...prv, [name]: value };
    });
  };
  // Effect to set representative details from user data if checkbox is checked

  useEffect(() => {
    if (
      isChecked &&
      userData?.first_name &&
      userData?.last_name &&
      userData.email.trim() &&
      userData.mobile.trim() &&
      userData?.countryShortName &&
      userData?.mobile_country_code
    ) {
      setRepDetals({
        first_name: userData?.first_name,
        last_name: userData?.last_name,
        email: userData.email.trim(),
        mobile: userData.mobile.trim(),
        mobile_country_code: {
          label:
            userData?.countryShortName + "  +" + userData?.mobile_country_code,
          value: userData?.mobile_country_code,
        },
      });
    } else {
      setRepDetals(initialRepDetals);
    }
  }, [isChecked, userData]);

  const checkErrors = () => {
    let localErr;

    const _countryCode = isChecked
      ? userData?.mobile_country_code
      : countryCode?.value;

    const isIndianNumber = _countryCode == INDIAN_MOBILE_CODE;
    const isMobileValid = isIndianNumber
      ? isValidMob(repDetals?.mobile?.trim())
      : repDetals?.mobile?.trim() !== "";

    if (
      !isMobileValid ||
      !emailPattern.test(repDetals?.email?.trim()) ||
      !repDetals?.first_name?.trim() ||
      !repDetals?.last_name?.trim()
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  // Function to post data and handle response
  const respPostData = async () => {
    const email = repDetals?.email.trim();
    const country_code = isChecked
      ? userData?.countryPhoneCode
      : countryCode?.value;
    let payload = {
      step: 2,
      use_same_user: isChecked,
      first_name: repDetals?.first_name?.trim(),
      last_name: repDetals?.last_name.trim(),
      email: email?.toLowerCase(),
      mobile: repDetals?.mobile.trim(),
      mobile_country_code: String(country_code),
    };
    const data = await apiCallPost(URLS.POST_BASIC_INFO, payload, true);
    if (data?.data?.status == "success") {
      setInfoDetals((prv) => {
        return {
          ...prv,
          info_2: payload,
        };
      });
      setFormStep(3);
    }
  };

  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    if (!Err) {
      respPostData();
    } else {
      setError(true);
    }
  };

  // Effect to reset representative details from info_2 on info_2 change
  useEffect(() => {
    setRepDetals({
      first_name: info_2?.first_name,
      last_name: info_2?.last_name,
      email: info_2?.email.trim(),
      mobile: info_2?.mobile.trim(),
    });
  }, [info_2]);

  // Function to go back to the previous form step
  const backToPage = () => {
    setFormStep(1);
  };

  return (
    <div className={`${tailwindClass.signup_rightInner} secondScreenWrap`}>
      <div className="text-center mb-20p md:mb-40p">
        <img
          src="/img/ondc-logo-blue.svg"
          className="block mb-1 md:mb-0 md:hidden m-auto"
          alt=""
        />
        <div className={`${tailwindClass.signup_heading}`}>
          Add Representative User
        </div>
        <p className="text-base">
          This user will be the point of contact for ONDC interactions. You can
          add/modify representative users at later stage.
        </p>
      </div>
      <div className="form_row mb-[24px] relative">
        <CheckboxInput
          className="flex text-sm text-blue"
          name="detailsCheck"
          label="I want to use the same details as provided during signup"
          checked={isChecked}
          onChange={() => {
            setIsChecked(!isChecked);
          }}
        />
      </div>
      <div className="form_row relative">
        <TextInput
          className={`${isChecked && "disable"}`}
          label="First Name"
          name="first_name"
          validationType="name"
          value={repDetals?.first_name}
          onChange={(e) => {
            handleLogin(e);
          }}
          error={error}
          errorMessage="Please enter valid representative First Name"
          required={true}
        />
      </div>
      <div className="form_row relative">
        <TextInput
          className={`${isChecked && "disable"}`}
          label="Last Name"
          name="last_name"
          validationType="name"
          value={repDetals?.last_name}
          onChange={(e) => {
            handleLogin(e);
          }}
          error={error}
          errorMessage="Please enter valid representative Last Name"
          required={true}
        />
      </div>
      <div className="form_row relative">
        <TextInput
          className={`${isChecked && "disable"}`}
          label="Email Address"
          name="email"
          validationType="email"
          value={repDetals?.email}
          onChange={(e) => {
            handleLogin(e);
          }}
          error={error}
          errorMessage="Please enter valid email"
          required={true}
        />
      </div>
      <div className="form_row relative mobileField">
        <InternationalMobile
          loginData={repDetals}
          handleLogin={handleLogin}
          countryCode={isChecked ? repDetals?.mobile_country_code : countryCode}
          setCountryCode={setCountryCode}
          disabled={isChecked}
        />
      </div>
      <SubmitBtn
        type="submit"
        className={`${tailwindClass.signup_submit_btn} ${checkErrors() && "disable"
          }`}
        name="Save & Next"
        onClickFunc={() => onSubmit()}
      />
      <SubmitBtn
        type="submit"
        className={"mt-[10px] button-outline"}
        name="Back"
        onClickFunc={() => backToPage()}
      />
    </div>
  );
};

export default SecondScreen;
