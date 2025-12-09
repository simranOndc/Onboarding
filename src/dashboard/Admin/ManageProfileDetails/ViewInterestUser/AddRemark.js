import { useEffect, useState } from "react";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../../common/submitBtn";
import { tailwindClass } from "../tailwindClasses";
import CommonPopup from "../../../../common/popup";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import { emailPattern, isValidMob } from "../../../../utils/common";
import moment from "moment";

const { form_wrp, form_col, form_col_select } = tailwindClass;

const initialRemark = {
  name: "",
  email: "",
  phone_number: "",
  last_contacted_on: "",
  disable_remarks_id: "",
  config_remarks_id: "",
  planned_live_date: "",
};

const AddRemark = ({
  organisation_interest_id,
  organisationId,
  setShowRemarkForm,
}) => {
  const [remarksData, setRemarksData] = useState(initialRemark);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [configRemarksOption, setConfigRemarksOption] = useState(null);
  const [disableOption, setDisableOption] = useState(null);

  const handleChange = (value, name) => {
    setRemarksData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchOption = async () => {
    const remarkMeta = await apiCallPost(URLS.ADD_REMARKS_META, {}, true);
    if (remarkMeta?.data?.status === "success") {
      setConfigRemarksOption(remarkMeta?.data?.data?.config_remarks);
      setDisableOption(remarkMeta?.data?.data?.disable_remarks);
    }
  };

  const fetchPrefilledData = async () => {
    const responsefilldata = await apiCallPost(URLS.ADD_REMARKS_VIEW, {
      organisation_interest_id,
    });

    if (responsefilldata?.data?.status === "success") {
      const data = responsefilldata?.data?.data;
      const {
        name,
        email,
        phone_number,
        last_contacted_on,
        planned_live_date,
        disable_remarks_id,
        disable_remarks_text,
        config_remarks_id,
        config_remarks_text,
      } = data;

      const temp = {
        name: name?.trim() || "",
        email: email?.trim() || "",
        phone_number: phone_number?.trim() || "",
        last_contacted_on: last_contacted_on?.trim() || "",
        planned_live_date: planned_live_date?.trim() || "",
        disable_remarks_id: disable_remarks_id
          ? {
              label: disable_remarks_text,
              value: disable_remarks_id,
            }
          : "",

        config_remarks_id: config_remarks_id
          ? { label: config_remarks_text, value: config_remarks_id }
          : "",
      };

      setRemarksData((prev) => ({
        ...prev,
        ...temp,
      }));
    }
  };

  useEffect(() => {
    fetchOption();
    fetchPrefilledData();
  }, []);

  const checkIfRemarksEmpty = () => {
    let isEmpty = true;

    if (
      remarksData?.name ||
      remarksData?.email ||
      remarksData?.phone_number ||
      remarksData?.last_contacted_on ||
      remarksData?.disable_remarks_id ||
      remarksData?.config_remarks_id ||
      remarksData?.planned_live_date
    ) {
      isEmpty = false;

      if (remarksData?.email && !emailPattern.test(remarksData.email)) {
        isEmpty = true;
      }

      if (remarksData?.phone_number && !isValidMob(remarksData.phone_number)) {
        isEmpty = true;
      }
    }

    return isEmpty;
  };

  const submitHandler = async () => {
    if (checkIfRemarksEmpty()) return;
    const payload = {
      organisation_id: organisationId,
      organisation_interest_id: organisation_interest_id,
      phone_number: remarksData?.phone_number || null,
      email: remarksData?.email || null,
      name: remarksData?.name || null,
      last_contacted_on: moment(remarksData?.last_contacted_on).isValid()
        ? moment(remarksData?.last_contacted_on).format("YYYY-MM-DD")
        : "",
      disable_remarks_id: remarksData?.disable_remarks_id?.value || null,
      config_remarks_id: remarksData?.config_remarks_id?.value || null,
      planned_live_date: moment(remarksData?.planned_live_date).isValid()
        ? moment(remarksData?.planned_live_date).format("YYYY-MM-DD")
        : "",
    };

    const response = await apiCallPost(URLS?.ADD_REMARKS, payload);

    if (response?.data?.status === "success") {
      setMessage(response?.data?.data?.message);
      setShowSuccessPopup(true);
      setRemarksData(initialRemark);
    }
  };

  return (
    <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
      <section>
        <div className="text-colorLightBlack font-bold mb-[16px] w-full">
          Contact Details
        </div>
        <div className={form_wrp}>
          <div className={form_col}>
            <TextInput
              label="Name"
              name="name"
              value={remarksData.name}
              onChange={(e) => handleChange(e.target.value, "name")}
              errorMessage=""
              validationType=""
              required={false}
              SHOW_PLACEHOLDER={false}
            />
          </div>
          <div className={form_col}>
            <TextInput
              label="Email Address"
              name="email"
              value={remarksData?.email || ""}
              onChange={(e) => {
                if (e.target.value.slice(0, 1) != "-")
                  handleChange(e.target.value, "email");
              }}
              errorMessage={
                !emailPattern.test(remarksData.email)
                  ? "Please enter valid Email"
                  : ""
              }
              validationType={remarksData?.email ? "email" : ""}
              required={false}
              SHOW_PLACEHOLDER={false}
            />
          </div>
          <div className={form_col}>
            <TextInput
              label="Phone number"
              name="mobile"
              value={remarksData.phone_number}
              validationType={remarksData.phone_number ? "mobile" : ""}
              onChange={(e) => {
                if (
                  e.target.value.length <= 10 &&
                  (/^\d+$/.test(e.target.value) || !e.target.value)
                ) {
                  handleChange(e.target.value, "phone_number");
                }
              }}
              errorMessage={
                !isValidMob(remarksData.phone_number)
                  ? "Please Enter Valid Phone Number"
                  : ""
              }
              required={false}
              SHOW_PLACEHOLDER={false}
            />
          </div>
        </div>
      </section>

      <section>
        <div className="text-colorLightBlack font-bold mb-[16px] w-full">
          Last Contacted On
        </div>
        <div className={form_wrp}>
          <div className={`mb-[24px] ${form_col}`}>
            <DateInput
              name="Select Date"
              selectedDate={
                remarksData.last_contacted_on
                  ? new Date(remarksData.last_contacted_on)
                  : null
              }
              dateFormat="dd/MM/yyyy"
              passDateToComponent={(date) =>
                handleChange(date, "last_contacted_on")
              }
              validationType=""
              errorMessage=""
              required={false}
              SHOW_PLACEHOLDER={false}
              maxDate={new Date()}
            />
          </div>
        </div>
      </section>
      <div className={form_wrp}>
        <div className={form_col_select}>
          <section>
            <div className="text-colorLightBlack font-bold mb-[16px] w-full">
              Disable Remarks
            </div>
            <div className={form_wrp}>
              <DropdownInput
                title="Select Disable Remarks"
                name="disable_remarks_id"
                placeholder="Select Disable Remarks"
                value={remarksData.disable_remarks_id}
                options={disableOption}
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "disable_remarks_id")
                }
                isMulti={false}
                chips={false}
                required={false}
                errorMessage=""
                className="w-full"
              />
            </div>
          </section>
        </div>
        <div className={form_col_select}>
          <section>
            <div className="text-colorLightBlack font-bold mb-[16px] w-full">
              Config Remarks
            </div>
            <div className={form_wrp}>
              <DropdownInput
                title="Select Config Remarks"
                name="config_remarks_id"
                placeholder="Select Config Remarks"
                value={remarksData.config_remarks_id}
                options={configRemarksOption}
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "config_remarks_id")
                }
                isMulti={false}
                chips={false}
                required={false}
                errorMessage=""
                className="w-full"
              />
            </div>
          </section>
        </div>
      </div>
      <section>
        <div className="text-colorLightBlack font-bold mb-[16px] w-full">
          Planned Live Date
        </div>
        <div className={form_wrp}>
          <div className={form_col}>
            <DateInput
              name="Select Date"
              selectedDate={
                remarksData.planned_live_date
                  ? new Date(remarksData.planned_live_date)
                  : null
              }
              passDateToComponent={(date) =>
                handleChange(date, "planned_live_date")
              }
              dateFormat="dd/MM/yyyy"
              validationType=""
              required={false}
              SHOW_PLACEHOLDER={false}
            />
          </div>
        </div>
      </section>

      <div className={form_wrp}>
        <div className={`my-[24px] ${form_col}`}>
          <SubmitBtn
            type="button"
            name={"Submit"}
            className={`${checkIfRemarksEmpty() ? "disable" : ""} w-full`}
            onClickFunc={submitHandler}
          />
        </div>
      </div>

      {showSuccessPopup && (
        <CommonPopup
          title="Successful"
          setShowInfo={() => setShowSuccessPopup(false)}
          descriptionClass="justify-center flex text-center"
          callbackFn={() => setShowRemarkForm(false)}
          submitBtn={true}
        >
          <div className="w-full">
            <div className="text-center mb-1">
              <img
                className="w-[80px] md:w-[120px]"
                src="/img/check-mark-verified.gif"
                alt=""
              />
            </div>
            <div>{message}</div>
          </div>
        </CommonPopup>
      )}
    </div>
  );
};

export default AddRemark;
