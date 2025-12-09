import { apiCallPost } from "../../utils/api";
import { checkValidation, INDIAN_COUNTRY_CODE } from "../../utils/common";

export const hasValidationError = (data, keys, validationTypes) => {
  return data.some((item) =>
    keys.some((key, index) =>
      checkValidation(validationTypes[index], item[key])
    )
  );
};

export const accountNumberMatch = (accountNumber, reconfirmAccountNumber) => {
  return reconfirmAccountNumber && accountNumber === reconfirmAccountNumber;
};

export const getBankDetails = async (url, payload, handleChange = () => {}) => {
  // GET_BANK_DETAILS_WITH_IFSC
  const ifscCode = await apiCallPost(url, { ifsc_code: payload });
  if (ifscCode?.data?.status === "success") {
    handleChange("bank_name", ifscCode?.data?.data?.bank_name);
  } else {
    handleChange("bank_name", "");
  }
};

export const makePayloadFields = (data = {}) => {
  return {
    tsp_np_id: data.tsp_np_id || null,
    gst_number: data?.gst_number?.value,
    nbbl_billing_address: (data.nbbl_billing_address || []).map((item) => {
      const copy = { ...item };
      delete copy.status;
      copy.country_id = copy?.country_id?.value;
      copy.state_id =
        copy.country_id === INDIAN_COUNTRY_CODE
          ? copy?.state_id.value
          : copy?.state_id;
      return copy;
    }),
    nbbl_spoc_details: [
      ...(data.nbbl_spoc_details || []).map((item) => {
        const copy = { ...item };
        delete copy.status;
        return copy;
      }),
    ],
    nbbl_subscriber_details_uat: [
      ...(data.nbbl_subscriber_details_uat || []).map((item) => {
        const copy = { ...item };
        delete copy.status;
        delete copy.state_id;
        delete copy.country_id;
        copy.subscriber_id = copy.subscriber_id?.value;
        copy.is_last_mile = copy.is_last_mile.value;
        delete copy.environment;
        copy.is_last_mile = Number(copy.is_last_mile);
        return copy;
      }),
    ],
    nbbl_subscriber_details_prod: [
      ...(data.nbbl_subscriber_details_prod || []).map((item) => {
        const copy = { ...item };
        delete copy.status;
        delete copy.state_id;
        delete copy.country_id;
        copy.subscriber_id = copy.subscriber_id?.value;
        copy.is_last_mile = copy.is_last_mile.value;
        delete copy.environment;
        copy.is_last_mile = Number(copy.is_last_mile);
        return copy;
      }),
    ],
    nbbl_bank_details_noca: [
      ...(data.nbbl_bank_details_noca || []).map((item, index) => {
        const copy = { ...item };
        delete copy.status;
        delete copy.state_id;
        delete copy.country_id;
        delete copy.bank_doc;
        delete copy.bank_attachment;
        copy.role_id = copy.role_id?.value;
        copy.subscriber_id = copy.subscriber_id?.value;
        copy.ifsc_code = copy.ifsc_code.toUpperCase();
        copy.account_type = 0;
        copy.noca_doc_id = "noca_doc_" + index;
        return copy;
      }),
    ],
    nbbl_bank_details_oca: [
      ...(data.nbbl_bank_details_oca || []).map((item, index) => {
        const copy = { ...item };
        delete copy.status;
        delete copy.bank_doc;
        delete copy.bank_attachment;
        copy.role_id = copy.role_id?.value;
        copy.subscriber_id = copy.subscriber_id?.value;
        copy.ifsc_code = copy.ifsc_code.toUpperCase();
        copy.account_type = 1;
        copy.oca_doc_id = "oca_doc_" + index;
        return copy;
      }),
    ],
  };
};
