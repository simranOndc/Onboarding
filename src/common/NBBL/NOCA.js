import { useEffect, useState } from "react";
import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import { URLS } from "../../utils/endpoints";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import VerifiedTickIcon from "../icons/VerifiedTickIcon";
import { accountNumberMatch, getBankDetails } from "./utils";
import FileUpload from "../FormsFields/FileUpload/FileUpload";
import DownloadIcons from "../icons/DownloadIcons";

const NOCADetails = ({
  isEdit,
  roleDropDown,
  nocaData = {},
  dropDownNOCASubscriberID,
  setMatchAccountNumber,
  handleChange = () => {},
}) => {
  const [isSameAccount, setIsSameAccount] = useState(true);

  const { form_wrp, form_col } = tailwindClass;

  useEffect(() => {
    if (isEdit && nocaData?.reconfirm_account_number) {
      const matchedAccount = accountNumberMatch(
        nocaData?.account_number,
        nocaData?.reconfirm_account_number
      );
      setMatchAccountNumber(matchedAccount);
      setIsSameAccount(matchedAccount);
    }
  }, [nocaData?.account_number, nocaData?.reconfirm_account_number, isEdit]);

  useEffect(() => {
    if (nocaData?.ifsc_code?.length > 10) {
      getBankDetails(
        URLS.GET_BANK_DETAILS_WITH_IFSC,
        nocaData?.ifsc_code,
        handleChange
      );
    } else {
      handleChange("bank_name", "");
    }
  }, [nocaData?.ifsc_code]);
  return (
    <div className={form_wrp}>
      <div className={form_col}>
        <DropdownInput
          title="Subscriber ID"
          name="subscriber_id"
          placeholder="Subscriber ID"
          isDisabled={!isEdit}
          value={nocaData?.subscriber_id}
          options={dropDownNOCASubscriberID}
          onChange={(selectedOption) =>
            handleChange("subscriber_id", selectedOption)
          }
          required={true}
          validateSelf={true}
          errorMessage="Please select Subscriber ID"
        />
      </div>

      <div className={form_col}>
        <DropdownInput
          title="Role"
          name="role_id"
          placeholder="Role"
          isDisabled={!isEdit}
          options={roleDropDown}
          value={nocaData?.role_id}
          onChange={(selectedOption) => handleChange("role_id", selectedOption)}
          required={true}
          validateSelf={true}
          errorMessage="Please enter valid Role"
        />
      </div>
      <div className={form_col}></div>
      <TextInput
        label="Name as per Bank Account"
        name="name_as_per_acc"
        disable={!isEdit}
        value={nocaData?.name_as_per_acc}
        onChange={(e) => handleChange("name_as_per_acc", e.target.value)}
        validationType="name"
        errorMessage="Please enter valid Name"
        required={true}
        className={form_col}
      />

      <div className={`relative ${form_col}`}>
        <TextInput
          label="Account Number"
          maxLength={30}
          type="password"
          hideShowIcon={true}
          name="account_number"
          disable={!isEdit}
          value={nocaData?.account_number}
          onChange={(e) => handleChange("account_number", e.target.value)}
          validationType="number"
          errorMessage="Please enter valid Account Number"
          required={true}
          autoComplete={false}
        />
        {isSameAccount &&
          nocaData?.account_number &&
          nocaData?.reconfirm_account_number && (
            <VerifiedTickIcon className="absolute top-[12px] right-[4px]" />
          )}
      </div>

      <div className={`relative mb-[24px] ${form_col}`}>
        <TextInput
          label="Reconfirm Account Number"
          name="reconfirm_account_number"
          value={nocaData?.reconfirm_account_number}
          disable={!isEdit}
          onChange={(e) =>
            handleChange("reconfirm_account_number", e.target.value)
          }
          maxLength={30}
          validationType="number"
          errorMessage="Please enter valid Account Number"
          required={true}
          className="!mb-[4px]"
        />
        {!isSameAccount && (
          <div className="text-red-500 text-sm mb-2">
            Account Number details are not matching.
          </div>
        )}
      </div>
      <div className={form_wrp}>
        <TextInput
          label="IFSC Code"
          name="ifsc_code"
          value={nocaData?.ifsc_code}
          onChange={(e) =>
            handleChange("ifsc_code", e.target.value.toUpperCase())
          }
          validationType="ifsc"
          errorMessage="Please enter valid IFSC Code"
          required={true}
          disable={!isEdit}
          className={form_col}
        />

        <TextInput
          label="Bank Name"
          name="bank_name"
          value={nocaData?.bank_name}
          disable={true}
          required={true}
          validationType="text"
          className={form_col}
        />
      </div>
      <div className={`${form_wrp} flex-col`}>
        <span className="text-[#606161] text-[14px] leading-[20px] font-normal mb-0.5">
          Upload soft copy of bank offer letter
        </span>
        <div className={`mb-[24px] ${form_col}`}>
          <FileUpload
            imageHandler={(data) => handleChange("bank_doc", data)}
            multiple={false}
            className={`remove-Lable ${
              isEdit ? "" : "disable pointer-events-none"
            }`}
            formatCriteria="PDF/JPG/PNG & Max size 10 MB"
            maxFile={1}
            required={true}
            maxSize={10485760}
            initialSelectedFile={nocaData?.bank_doc || []}
            accept=".pdf, .jpg, .jpeg, .png, application/pdf, image/jpeg, image/png"
          />
        </div>{" "}
        {nocaData?.bank_doc?.[0]?.path && (
          <a
            href={nocaData?.bank_doc?.[0]?.path}
            download={nocaData?.bank_doc?.[0]?.path}
          >
            <span
              className={`text-[10px] flex items-center text-colorLightBlack ml-[12px] gap-[4px] pt-[8px] inline-block}`}
            >
              <DownloadIcons />{" "}
              <span className="cursor-pointer text-xs mt-[4px] font-bold text-colorDarkBlue">
                Download
              </span>
            </span>
          </a>
        )}
      </div>
    </div>
  );
};

export default NOCADetails;
