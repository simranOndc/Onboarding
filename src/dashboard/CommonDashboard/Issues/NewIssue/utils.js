import {
  KEY_ONDC_ISSUES,
  KEY_PARTICIPANT_ISSUES,
  urlValidation,
} from "../../../../utils/common";

export const checkValidationError = (data) => {
  let error = false;
  let category = data?.issue_category?.value;
  if (
    !data?.raised_by_config?.value ||
    !data?.issue_type ||
    !data?.raised_for?.value ||
    !data?.raised_for_config?.value ||
    !category ||
    !data?.issue_subcategory?.value ||
    !data?.expected_response_time ||
    !data?.expected_resolution_time ||
    !data?.editor_details ||
    !data?.summary
  ) {
    error = true;
  }
  if ((category === 10 || category === 13) && !data?.api_call?.value) {
    error = true;
  }
  if (category === 11 || category === 14) {
    if (
      !data.provider_id || // Check if provider_id is missing
      !data.transaction_id || // Check if transaction_id is missing
      !data.sending_date || // Check if sending_date is missing
      !data.exclusions || // Check if exclusions is missing
      !data.nack || // Check if nack is missing
      !data.rejection_report || // Check if rejection_report is missing
      !data.evidence || // Check if evidence is missing
      !data.visibility || // Check if visibility is missing
      !data.seller_provider_id || // Check if seller_provider_id is missing
      !data.treatment || // Check if treatment is missing
      !data.logistics_disclosures || // Check if logistics_disclosures is missing
      !data.url || // Check if url is missing
      !urlValidation.test(data.url) ||
      !data?.more_details?.value // Check if more_details is missing
    ) {
      error = true;
    }
  }
  return error;
};

export const makeSubmitPayload = (data, isAdmin) => {
  const extraFields = {};
  let category = data?.issue_category?.value;
  if (category === 10 || category === 13) {
    extraFields.api_call = data?.api_call?.value;
  }
  if (category === 11 || category === 14) {
    extraFields.more_details = data?.more_details?.value;
    extraFields.provider_id = data?.provider_id || "";
    extraFields.transaction_id = data?.transaction_id || "";
    extraFields.sending_date = data?.sending_date || "";
    extraFields.nack = data?.nack || "";
    extraFields.rejection_report = data?.rejection_report || "";
    extraFields.evidence = data?.evidence?.value || "";
    extraFields.seller_provider_id = data?.seller_provider_id || "";
    extraFields.url = data?.url || "";
    extraFields.exclusions = data?.exclusions?.value;
    extraFields.visibility = data?.visibility?.value;
    extraFields.treatment = data?.treatment?.value;
    extraFields.logistics_disclosures = data?.logistics_disclosures?.value;
  }
  const formData = new FormData();
  formData.append("extra_fields", JSON.stringify(extraFields));
  formData.append("raised_by_config_id", +data?.raised_by_config?.value);
  formData.append(
    "issue_type",
    data?.issue_type === KEY_ONDC_ISSUES
      ? 3
      : data?.issue_type === KEY_PARTICIPANT_ISSUES
      ? 2
      : ""
  );
  formData.append("raised_for_id", data?.raised_for?.value);
  formData.append("raised_for_config_id", +data?.raised_for_config?.value);
  formData.append("issue_category_id", data?.issue_category?.value);
  formData.append("issue_subcategory_id", data?.issue_subcategory?.value);
  formData.append("expected_response_time", data?.expected_response_time);
  formData.append("expected_resolution_time", data?.expected_resolution_time);
  formData.append("viewers", JSON.stringify(data?.Viewers || []));
  formData.append("Linked_issue", JSON.stringify(data?.Linked_issue || []));
  if (isAdmin) {
    formData.append("tags", JSON.stringify(data?.tags || []));
  }
  formData.append("grievance_title", data?.summary);
  formData.append("grievance_details", data?.editor_details);
  formData.append("mention_list", JSON.stringify(data?.mention_list || []));
  // if (data?.attachment) {
  //   formData.append("attachment", data?.attachment[0]);
  // }

  if (data?.attachment?.length) {
    for (let i = 0; i < data?.attachment?.length; i++) {
      formData.append("attachment", data?.attachment[i]);
    }
  }
  return formData;
};
