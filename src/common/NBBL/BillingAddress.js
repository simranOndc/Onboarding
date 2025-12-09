import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import { INDIAN_COUNTRY_CODE } from "../../utils/common";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";

const BillingAddress = ({
  isEdit,
  billingData,
  countryOptions,
  stateList,
  handleChange = () => {},
}) => {
  const { form_wrp, form_col } = tailwindClass;

  return (
    <div className={form_wrp}>
      <TextInput
        label="Building/Street/Area"
        name="address"
        value={billingData?.address}
        onChange={(e) => handleChange("address", e.target.value)}
        validationType="name"
        errorMessage="Please enter valid Building/Street/Area"
        required={true}
        disable={!isEdit}
        className={form_col}
      />

      <TextInput
        label="Locality/Town"
        name="town"
        value={billingData?.town}
        onChange={(e) => handleChange("town", e.target.value)}
        validationType="name"
        errorMessage="Please enter valid Locality/Town"
        required={true}
        disable={!isEdit}
        className={form_col}
      />

      <TextInput
        label="City/District"
        name="city"
        value={billingData?.city}
        onChange={(e) => handleChange("city", e.target.value)}
        validationType="name"
        errorMessage="Please enter valid City/District"
        required={true}
        disable={!isEdit}
        className={form_col}
      />
      <div className={form_col}>
        <DropdownInput
          title="Country"
          name="country_id"
          placeholder="Country"
          value={billingData?.country_id}
          options={countryOptions}
          onChange={(selectedOption) =>
            handleChange("country_id", selectedOption, true)
          }
          isDisabled={!isEdit}
          required={true}
          validateSelf={true}
          errorMessage="Please select Country"
        />
      </div>
      {billingData?.country_id?.value == INDIAN_COUNTRY_CODE ? (
        <div className={form_col}>
          <DropdownInput
            title="State"
            name="state_id"
            placeholder="State"
            value={billingData?.state_id}
            onChange={(selectedOption) =>
              handleChange("state_id", selectedOption)
            }
            options={stateList} // Replace with actual options if available
            required={true}
            validateSelf={true}
            isDisabled={!isEdit}
            errorMessage="Please select State"
          />
        </div>
      ) : (
        <TextInput
          label="State"
          name="state_id"
          value={billingData?.state_id}
          onChange={(e) => handleChange("state_id", e.target.value)}
          validationType="name"
          errorMessage="Please enter valid State"
          required={true}
          disable={!isEdit}
          className={form_col}
        />
      )}
      <TextInput
        label="Pin Code"
        name="pin_code"
        value={billingData?.pin_code}
        onChange={(e) => handleChange("pin_code", e.target.value)}
        validationType="pincode"
        errorMessage="Please enter valid Pin Code"
        required={true}
        disable={!isEdit}
        className={form_col}
      />
    </div>
  );
};
export default BillingAddress;
