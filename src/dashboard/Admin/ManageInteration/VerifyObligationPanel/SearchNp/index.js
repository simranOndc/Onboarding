import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import SubmitBtn from "../../../../../common/submitBtn";

const SearchNp = (props) => {
  return (
    <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
      <div className="flex justify-between mb-1 font-bold text-base text-colorLightBlack">
        Search NP
      </div>
      <div className="grid gap-x-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        <DropdownInput
          title="Role"
          label="Role"
          options={props?.listing?.roles}
          value={props?.formValue?.role_id}
          errorMessage="Please select a role."
          onChange={(selectedOption) => {
            props?.updateFormValue("role_id", selectedOption);
          }}
          name="role_id"
          required={true}
          validateSelf={true}
          error={props?.formValue?.role_id ? false : true}
        />
        <DropdownInput
          title="Domain"
          label="Domain"
          options={props?.listing?.categories}
          value={props?.formValue?.category_id}
          errorMessage="Please select a category."
          onChange={(selectedOption) => {
            props?.updateFormValue("category_id", selectedOption);
          }}
          required={true}
          validateSelf={true}
          error={props?.formValue?.category_id ? false : true}
        />
        <DropdownInput
          title="Transaction Type"
          label="Transaction Type"
          options={props?.listing?.transaction_types}
          validationType="dropDown"
          value={props?.formValue?.transaction_type_id}
          errorMessage="Please select a transaction."
          onChange={(selectedOption) => {
            props?.updateFormValue("transaction_type_id", selectedOption);
          }}
          required={true}
          validateSelf={true}
          error={props?.formValue?.transaction_type_id ? false : true}
        />
        <DropdownInput
          title="API"
          label="Api"
          options={props?.listing?.api_versions}
          validationType="dropDown"
          value={props?.formValue?.api_version_id}
          errorMessage="Please select api."
          onChange={(selectedOption) => {
            props?.updateFormValue("api_version_id", selectedOption);
          }}
          required={true}
          validateSelf={true}
          error={props?.formValue?.api_version_id ? false : true}
        />

        <DropdownInput
          title="Status"
          label="Status"
          options={props?.listing?.onboardingStage}
          validationType="dropDown"
          value={props?.formValue?.onboardingStage}
          errorMessage="Please select status."
          onChange={(selectedOption) => {
            props?.updateFormValue("onboardingStage", selectedOption);
          }}
          required={true}
          validateSelf={true}
          error={props?.formValue?.onboardingStage ? false : true}
        />
      </div>
      <div className="w-[300px]">
        <SubmitBtn
          name="Submit"
          className={` ${
            (props?.formValue?.role_id?.value == "" ||
              props?.formValue?.category_id?.value == "" ||
              props?.formValue?.transaction_type_id?.value == "" ||
              props?.formValue?.api_version_id?.value == "" ||
              props?.formValue?.onboardingStage?.value == "") &&
            "disable"
          }`}
          onClickFunc={props?.submitSearch}
        />
      </div>
    </div>
  );
};

export default SearchNp;
