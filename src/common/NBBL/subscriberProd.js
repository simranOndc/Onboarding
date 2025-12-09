import moment from "moment/moment";
import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import DateInput from "../FormsFields/DateInput/DateInput";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import { booleanOptions } from "./constant";

const ProdSubscriber = ({
  isEdit,
  prodSubscriber,
  subscriberDropDown,
  handleChange = () => {},
}) => {
  const { form_wrp, form_col } = tailwindClass;
  return (
    <div className={form_wrp}>
      <TextInput
        label="NP’s API End-Point URL"
        name="endpoint_url"
        value={prodSubscriber?.endpoint_url}
        onChange={(e) => handleChange("endpoint_url", e.target.value)}
        validationType="url"
        errorMessage="Please enter valid NP’s API End-Point URL"
        required={true}
        disable={!isEdit}
        maxLength={100}
        className={form_col}
      />

      <div className={form_col}>
        <DropdownInput
          title="Subscriber ID of NP"
          name="subscriber_id"
          placeholder="Subscriber ID of NP"
          isDisabled={!isEdit}
          options={subscriberDropDown}
          value={prodSubscriber.subscriber_id}
          onChange={(selectedOption) =>
            handleChange("subscriber_id", selectedOption)
          }
          required={true}
          validateSelf={true}
          errorMessage="Please select valid Subscriber ID"
        />
      </div>

      <TextInput
        label="Public Key"
        name="public_key"
        value={prodSubscriber?.public_key}
        onChange={(e) => handleChange("public_key", e.target.value)}
        validationType="kye_64"
        errorMessage="Please enter valid Public Key"
        required={true}
        disable={!isEdit}
        className={form_col}
      />
      <div className={`mb-[24px] ${form_col}`}>
        <DateInput
          name="Expiry date of Public Key"
          key="public_key_expiry_date"
          disabled={!isEdit}
          selectedDate={
            prodSubscriber?.public_key_expiry_date &&
            moment(
              prodSubscriber?.public_key_expiry_date,
              "YYYY-MM-DD",
              true
            ).isValid()
              ? moment(
                  prodSubscriber?.public_key_expiry_date,
                  "YYYY-MM-DD"
                ).toDate()
              : null
          }
          dateFormat="dd/MM/yyyy"
          errorMessage="This field is required."
          passDateToComponent={(data) =>
            handleChange("public_key_expiry_date", data)
          }
        />
      </div>

      <div className={form_col}>
        <DropdownInput
          title="Last mile opt in (Yes/No)"
          name="is_last_mile"
          placeholder="Last mile opt in (Yes/No)"
          isDisabled={!isEdit}
          options={booleanOptions}
          value={prodSubscriber?.is_last_mile}
          onChange={(selectedOption) =>
            handleChange("is_last_mile", selectedOption)
          }
          required={true}
          validateSelf={true}
          errorMessage="Please add TSP first before selecting the TSP for NBBL"
        />
      </div>
    </div>
  );
};

export default ProdSubscriber;
