import moment from "moment";
import { useEffect, useState } from "react";
import { apiCallPost } from "../../utils/api";
import { isEmpty, pattern } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import DateInput from "../FormsFields/DateInput/DateInput";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

// FirstScreen Component
const FirstScreen = ({
  setFormStep,
  info_1,
  setInfoDetals,
  setDomainDropDown,
}) => {
  const initialSelfDetals = {
    organisation_name: info_1 ? info_1?.organisation_name : "",
    url: info_1 ? info_1?.website_url : "",
    date_o_inc: info_1
      ? moment(info_1?.year_of_incorporation?.toString()).toDate()
      : "",
    no_of_employee: info_1
      ? {
          value: info_1?.employee_count_range,
          label: info_1?.employee_count_range,
        }
      : "",
    // turnover_of_org: info_1 ? info_1?.turnover : "",
    turnover_of_org: info_1
      ? {
          value: info_1?.turnover,
          label: info_1?.turnover,
        }
      : "",
  };

  // State hooks
  const [selfDetals, setSelfDetals] = useState(initialSelfDetals);
  const [employee, setEmployee] = useState();
  const [turnOver, setTurnOver] = useState();
  const [error, setError] = useState(false);

  // useEffect to initialize form with info_1 data
  useEffect(() => {
    setSelfDetals(initialSelfDetals);
    getTurnover(initialSelfDetals);
  }, [info_1]);

  // Function to get turnover options from API and update state
  const getTurnover = async (initialSelfDetals) => {
    const data = await apiCallPost(
      URLS.GET_PROFILE_BASIC_INFO_DROPDOWN,
      {},
      true
    );
    if (data?.status === 200 && data?.data?.data) {
      setDomainDropDown({
        ["category_of_products"]: data?.data?.data?.category_of_products,
        ["how_you_find_us"]: data?.data?.data?.how_you_find_us,
      });
      const dropOptions = data?.data?.data?.turnover_of_organisation;
      setTurnOver(dropOptions);

      let newData = initialSelfDetals;
      //getting label by already selected value by API.
      if (info_1?.turnover) {
        const selectedOption = dropOptions.find(
          (d) => d.value === info_1?.turnover
        );
        newData = {
          ...initialSelfDetals,
          turnover_of_org: selectedOption || initialSelfDetals.turnover_of_org,
        };
      }
      getEmpRange(newData);
    }
  };

  // Function to get employee count ranges from API and update state
  const getEmpRange = async (newData) => {
    const data = await apiCallPost(URLS.GET_BASIC_INFO_EMPL, {}, true);
    if (data?.status === 200 && data?.data?.data) {
      const dropOptions = data?.data?.data?.employee_count_ranges;
      setEmployee(dropOptions);

      //getting label by already selected value by API.
      if (info_1?.employee_count_range) {
        const selectedOption = dropOptions.find(
          (d) => d.value === info_1?.employee_count_range
        );

        setSelfDetals({
          ...newData,
          no_of_employee: selectedOption || newData.no_of_employee,
        });
        return;
      }
      setSelfDetals(newData);
    }
  };

  // Handler for input changes
  const handleLogin = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setSelfDetals((prv) => {
      return { ...prv, [name]: value };
    });
  };

  // Function to check for form errors
  const checkErrors = () => {
    let localErr;
    if (
      !selfDetals?.organisation_name?.trim() ||
      !selfDetals?.url?.trim() ||
      !pattern.test(selfDetals?.url?.trim()) ||
      !selfDetals?.date_o_inc ||
      !selfDetals?.turnover_of_org?.value
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    if (!Err) {
      let payload = {
        step: 1,
        organisation_name: selfDetals?.organisation_name?.trim(),
        website_url: selfDetals?.url?.trim(),
        year_of_incorporation: new Date(selfDetals?.date_o_inc)?.getFullYear(),
        employee_count_range: selfDetals?.no_of_employee?.value,
        turnover: selfDetals?.turnover_of_org.value,
        use_same_user: false,
      };
      const data = await apiCallPost(URLS.POST_BASIC_INFO, payload, true);
      if (data?.data?.status === "success") {
        setInfoDetals((prv) => {
          return {
            ...prv,
            info_1: payload,
          };
        });
        setFormStep(2);
      }
    } else {
      setError(true);
    }
  };
  return (
    <div className={`${tailwindClass.signup_rightInner} firstScreenWrap`}>
      <div className="text-center mb-20p md:mb-40p">
        <img
          src="/img/ondc-logo-blue.svg"
          className="block mb-1 md:mb-0 md:hidden m-auto"
          alt=""
        />
        <div className={`${tailwindClass.signup_heading}`}>
          Tell us a bit about your organization.
        </div>
        <p className="text-base">
          You can modify these later in profile section
        </p>
      </div>
      <div className="form_row relative">
        <TextInput
          className=""
          label="Organization Name"
          name="organisation_name"
          validationType="name"
          value={selfDetals?.organisation_name}
          onChange={(e) => handleLogin(e)}
          error={error}
          errorMessage="Please enter valid Organization Name"
          required={true}
        />
      </div>
      <div className="form_row relative">
        <TextInput
          className=""
          label="Website URL"
          name="url"
          validationType="url"
          value={selfDetals?.url}
          onChange={(e) => handleLogin(e)}
          error={error}
          errorMessage="Please enter valid URL"
          required={true}
        />
      </div>
      <div className="w-full mb-24p">
        <DateInput
          name="Year of Incorporation"
          passDateToComponent={(date) => {
            setSelfDetals({
              ...selfDetals,
              date_o_inc: date,
            });
          }}
          selectedDate={selfDetals?.date_o_inc || ""}
          classParent=""
          showYearPicker={true}
          dateFormat="yyyy"
          maxDate={new Date()}
          minDate={new Date(moment().subtract(200, "years"))}
          disabled={false}
          required={true}
        />
        {error && !selfDetals?.date_o_inc && (
          <span className="text-sm text-errorColor mt-[3px] mb-24p block">
            Please enter valid Date
          </span>
        )}
      </div>
      <div className="form_row relative">
        <DropdownInput
          title="Employee Strength"
          name="no_of_employee"
          placeholder="Employee Strength"
          value={selfDetals?.no_of_employee}
          options={employee}
          className=""
          onChange={(selectedOption) =>
            setSelfDetals({
              ...selfDetals,
              no_of_employee: selectedOption,
            })
          }
        />
      </div>
      <div className="form_row relative">
        <DropdownInput
          title="Turnover of Organization"
          name="turnover_of_org"
          placeholder="Turnover of Organization"
          value={selfDetals?.turnover_of_org}
          options={turnOver}
          className=""
          onChange={(selectedOption) =>
            setSelfDetals({
              ...selfDetals,
              turnover_of_org: selectedOption,
            })
          }
          required={true}
          validateSelf={true}
          error={error}
          errorMessage="Please select turnover"
        />
      </div>
      <SubmitBtn
        type="submit"
        className={`${tailwindClass.signup_submit_btn} ${
          (isEmpty(selfDetals) ||
            !selfDetals?.date_o_inc ||
            !selfDetals?.organisation_name?.trim() ||
            !selfDetals?.turnover_of_org?.value ||
            !pattern.test(selfDetals?.url?.trim()) ||
            !selfDetals?.url?.trim()) &&
          "disable"
        }`}
        name="Save & Next"
        onClickFunc={() => onSubmit()}
      />
    </div>
  );
};

export default FirstScreen;
