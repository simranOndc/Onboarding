import { useEffect, useState } from "react";
import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import { URLS } from "../../utils/endpoints";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import VerifiedTickIcon from "../icons/VerifiedTickIcon";
import { accountNumberMatch, getBankDetails } from "./utils";
import FileUpload from "../FormsFields/FileUpload/FileUpload";
import DownloadIcons from "../icons/DownloadIcons";

const OCA = ({
  isEdit,
  optionsOCASubscriberID,
  roleOptions,
  ocaData,
  setMatchAccountNumber,
  handleChange = () => {},
}) => {
  const [isSameAccount, setIsSameAccount] = useState(true);
  const { form_wrp, form_col } = tailwindClass;

  useEffect(() => {
    if (isEdit && ocaData?.reconfirm_account_number) {
      const matchedAccount = accountNumberMatch(
        ocaData?.account_number,
        ocaData?.reconfirm_account_number
      );
      setMatchAccountNumber(matchedAccount);
      setIsSameAccount(matchedAccount);
    }
  }, [ocaData?.account_number, ocaData?.reconfirm_account_number, isEdit]);

  useEffect(() => {
    if (ocaData?.ifsc_code?.length > 10) {
      getBankDetails(
        URLS.GET_BANK_DETAILS_WITH_IFSC,
        ocaData?.ifsc_code,
        handleChange
      );
    }
  }, [ocaData?.ifsc_code]);

  return (
    <div className={form_wrp}>
      <div className={form_col}>
        <DropdownInput
          title="Subscriber ID"
          name="subscriber_id"
          placeholder="Subscriber ID"
          isDisabled={!isEdit}
          value={ocaData?.subscriber_id}
          options={optionsOCASubscriberID}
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
          value={ocaData?.role_id}
          options={roleOptions}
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
        value={ocaData?.name_as_per_acc}
        onChange={(e) => handleChange("name_as_per_acc", e.target.value)}
        validationType="name"
        errorMessage="Please enter valid Name"
        required={true}
        disable={!isEdit}
        className={form_col}
      />
      <div className={`relative ${form_col}`}>
        <TextInput
          label="Account Number"
          name="account_number"
          type="password"
          hideShowIcon={true}
          value={ocaData?.account_number}
          onChange={(e) => handleChange("account_number", e.target.value)}
          validationType="number"
          maxLength={30}
          errorMessage="Please enter valid Account Number"
          required={true}
          disable={!isEdit}
          autoComplete={false}
        />
        {isSameAccount &&
          ocaData?.account_number &&
          ocaData?.reconfirm_account_number && (
            <VerifiedTickIcon className="absolute top-[12px] right-[4px]" />
          )}
      </div>

      <div className={`relative mb-[24px] ${form_col}`}>
        <TextInput
          label="Reconfirm Account Number"
          name="reconfirm_account_number"
          value={ocaData?.reconfirm_account_number}
          onChange={(e) =>
            handleChange("reconfirm_account_number", e.target.value)
          }
          validationType="number"
          maxLength={30}
          errorMessage="Please enter valid Account Number"
          required={true}
          disable={!isEdit}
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
          value={ocaData?.ifsc_code?.toUpperCase()}
          onChange={(e) => handleChange("ifsc_code", e.target.value)}
          validationType="ifsc"
          errorMessage="Please enter valid IFSC Code"
          required={true}
          disable={!isEdit}
          className={form_col}
        />

        <TextInput
          label="Bank Name"
          name="bank_name"
          value={ocaData?.bank_name}
          required={true}
          disable={true}
          className={form_col}
        />
      </div>
      <div className={`${form_wrp} flex-col`}>
        <span className="text-[#606161] text-[14px] leading-[20px] font-normal mb-0.5">
          Upload cancelled cheque with legal name of entity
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
            initialSelectedFile={ocaData?.bank_doc || []}
            accept=".pdf, .jpg, .jpeg, .png, application/pdf, image/jpeg, image/png"
          />
        </div>
        {ocaData?.bank_doc?.[0]?.path && (
          <a
            href={ocaData?.bank_doc?.[0]?.path}
            download={ocaData?.bank_doc?.[0]?.path}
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

export default OCA;
