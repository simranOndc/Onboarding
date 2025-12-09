// import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import DateInput from "../../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import TextArea from "../../../../../common/FormsFields/TextArea/TextArea";
// import { alphaNumericPatternSpace } from "../../../../../utils/common";
import { tailwindClasess } from "../tailwindClasess";

const ParticipantIssues = ({
  formData,
  handleChange,
  RAISE_FORM = false,
  metaData,
}) => {
  const COMMON_OPTIONS = [
    { label: "Yes", value: 1 },
    { label: "No", value: 2 },
  ];
  const { first_field, middle_field, rows } = tailwindClasess;

  return (
    <>
      <div className={rows}>
        <div className={`w-full max-w-full md:max-w-[33.33%] ${first_field}`}>
          <DropdownInput
            title="More Details"
            name="more_details"
            placeholder="More Details"
            value={formData["details"] || formData?.more_details}
            options={metaData?.dynamicField?.more_details}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "more_details")
            }
            required
            isDisabled={!RAISE_FORM}
          />
        </div>
        <div className={middle_field}>
          <TextArea
            label="Provider Id of the store"
            name="provider_id"
            value={formData?.provider_id || ""}            
            SHOW_PLACEHOLDER={false}
            onChange={(e) => {
                handleChange(e.target.value, "provider_id"); // Allow all characters
            }}
            required={true}
            maxLength={100}
            disable={!RAISE_FORM}
          />
        </div>
        <div className={first_field}>
          <TextArea
            label="Transaction Id from on-search"
            name="transaction_id"
            value={formData?.transaction_id || ""}
          
            SHOW_PLACEHOLDER={false}
            onChange={(e) => {
              handleChange(e.target.value, "transaction_id"); // Allow all characters
            }}
            required={true}
            maxLength={100}
            disable={!RAISE_FORM}
          />
        </div>
      </div>
      <div className={rows}>
        <div className={`mb-24p ${first_field}`}>
          <DateInput
            name="Date for sending on_search"
            passDateToComponent={(e) => handleChange(e, "sending_date")}
            selectedDate={
              formData?.sending_date ? new Date(formData?.sending_date) : ""
            }
            dateFormat="dd/MM/yyyy"
            disabled={!RAISE_FORM}
            required={true}
            SHOW_PLACEHOLDER={false}
            validationType="date"
            errorMessage="Select valid Date"
          />
        </div>

        <div className={middle_field}>
          <DropdownInput
            title="Seller App declares they have read Buyer App's listing criteria and the exclusion is not in line as per the disclosures"
            placeholder="Seller App declares they have read Buyer App's listing criteria and the exclusion is not in line as per the disclosures"
            name="exclusions"
            value={formData?.exclusions || ""}
            options={COMMON_OPTIONS}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "exclusions")
            }
            required
            isDisabled={!RAISE_FORM}
          />
        </div>
        <div className={first_field}>
          <TextArea
            label="NACK reason from Gateway Rejection Report"
            name="nack"
            value={formData?.nack || ""}           
            SHOW_PLACEHOLDER={false}
            onChange={(e) => {
              handleChange(e.target.value, "nack"); // Allow all characters
            }}
            required={true}
            maxLength={100}
            disable={!RAISE_FORM}
          />
        </div>
      </div>

      <div className={rows}>
        <div className={first_field}>
          <TextArea
            label="Error code from the Catalog Rejection Report"
            name="rejection_report"
            value={formData?.rejection_report || ""}           
            SHOW_PLACEHOLDER={false}
            onChange={(e) => {
               handleChange(e.target.value, "rejection_report"); // Allow all characters
            }}
            required={true}
            maxLength={100}
            disable={!RAISE_FORM}
          />
        </div>

        <div className={middle_field}>
          <DropdownInput
            title="Seller App declares they have submitted evidence of the store not being visible"
            placeholder="Seller App declares they have submitted evidence of the store not being visible"
            name="evidence"
            value={formData?.evidence || ""}
            options={COMMON_OPTIONS}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "evidence")
            }
            required
            isDisabled={!RAISE_FORM}
          />
        </div>
        <div className={first_field}>
          <DropdownInput
            title="Is the provider visible on other buyer apps?"
            placeholder="Is the provider visible on other buyer apps?"
            name="visibility"
            value={formData?.visibility || ""}
            options={COMMON_OPTIONS}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "visibility")
            }
            required
            isDisabled={!RAISE_FORM}
          />
        </div>
      </div>
      <div className={rows}></div>

      <div className={rows}>
        <div className={first_field}>
          <TextArea
            label="Provider Id of the seller whose inventory is not visible"
            name="seller_provider_id"
            value={formData?.seller_provider_id || ""}
            
            SHOW_PLACEHOLDER={false}
            onChange={(e) => {
              handleChange(e.target.value, "seller_provider_id"); // Allow all characters
            }}
            required={true}
            maxLength={100}
            disable={!RAISE_FORM}
          />
        </div>
        <div className={middle_field}>
          <DropdownInput
            title="Buyer App has read Seller App's disclosures on differential treatment"
            placeholder="Buyer App has read Seller App's disclosures on differential treatment"
            name="treatment"
            value={formData?.treatment || ""}
            options={COMMON_OPTIONS}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "treatment")
            }
            required
            isDisabled={!RAISE_FORM}
          />
        </div>
        <div className={first_field}>
          <DropdownInput
            title="Logistics Buyer has read the Logistics Service Provider's disclosures on differential treatment"
            placeholder="Logistics Buyer has read the Logistics Service Provider's disclosures on differential treatment"
            name="logistics_disclosures"
            value={formData?.logistics_disclosures || ""}
            options={COMMON_OPTIONS}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "logistics_disclosures")
            }
            required
            isDisabled={!RAISE_FORM}
          />
        </div>
      </div>
      <div className={rows}>
        <div className={first_field}>
          <TextArea
            label="URL of disclosure by Seller App for differential treatment"
            name="url"
            value={formData?.url || ""}
            validationType="urlEncrypted"
            SHOW_PLACEHOLDER={false}
            onChange={(e) => {
              handleChange(e.target.value, "url");
            }}
            required={true}
            maxLength={100}
            disable={!RAISE_FORM}
          />
        </div>
      </div>
    </>
  );
};

export default ParticipantIssues;
