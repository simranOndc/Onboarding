import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import DropdownInput from "../FormsFields/DropdownInput";
import FileUpload from "../FormsFields/FileUpload/FileUpload";
import TextInput from "../FormsFields/TextInput/TextInput";
import DownloadIcons from "../icons/DownloadIcons";
import VerifiedTickIcon from "../icons/VerifiedTickIcon";

const OrgDetails = ({ nbblData = {}, isEdit, setNBBLData, gst }) => {
  const { form_wrp, form_col } = tailwindClass;

  const handleChange = (name, value) => {
    setNBBLData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <>
      <div className={form_wrp}>
        <TextInput
          label="Org ID"
          name="nbbl_detail_id"
          value={nbblData?.organisation_id}
          required={true}
          disable={true}
          className={form_col}
        />

        <TextInput
          label="Org Name"
          name="organisation_name"
          value={nbblData.organisation_name}
          validationType="text"
          errorMessage="Please enter valid Org Name"
          required={true}
          disable={true}
          className={form_col}
        />

        <TextInput
          label="Website Url"
          name="website_url"
          value={nbblData.website_url}
          validationType="text"
          errorMessage="Please enter valid Website Url"
          required={true}
          disable={true}
          className={form_col}
        />

        <TextInput
          label="Legal Entity Name"
          name="entity_name"
          value={nbblData.entity_name}
          validationType="text"
          required={true}
          disable={true}
          className={form_col}
        />
      </div>
      <div>
        <div className={form_wrp}>
          <div className={`relative ${form_col}`}>
            <TextInput
              label="PAN of Company/Legal Entity"
              name="pan_number"
              value={nbblData.pan_number}
              validationType="text"
              errorMessage="Please enter valid PAN of Company/Legal Entity"
              required={true}
              disable={true}
            />
            {nbblData?.pan_verified && (
              <VerifiedTickIcon className="absolute top-[12px] right-[4px]" />
            )}
          </div>
          <div className={`mb-[24px] ${form_col}`}>
            <FileUpload
              imageHandler={(data) => handleChange("pan_doc", data)}
              multiple={false}
              className={`remove-Lable ${
                isEdit ? "" : "disable pointer-events-none"
              }`}
              formatCriteria="PDF/JPG/PNG & Max size 10 MB"
              maxFile={1}
              required={true}
              maxSize={10485760}
              initialSelectedFile={nbblData?.pan_doc || []}
              accept=".pdf, .jpg, .jpeg, .png, application/pdf, image/jpeg, image/png"
            />
          </div>
          {nbblData?.pan_doc?.[0]?.path && (
            <a
              href={nbblData?.pan_doc?.[0]?.path}
              download={nbblData?.pan_doc?.[0]?.path}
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
        <div className={form_wrp}>
          <div className={form_col}>
            <DropdownInput
              title="GSTIN"
              name="gst_number"
              placeholder="GSTIN"
              isDisabled={!isEdit}
              options={gst}
              value={nbblData?.gst_number}
              onChange={(selectedOption) =>
                handleChange("gst_number", selectedOption)
              }
              validationType="dropDown"
              required={true}
              validateSelf={true}
              errorMessage="Please select valid GST number"
            />
          </div>
          <div className={`mb-[24px] ${form_col}`}>
            <FileUpload
              imageHandler={(data) => handleChange("gstin_doc", data)}
              multiple={false}
              className={`remove-Lable ${
                isEdit ? "" : "disable pointer-events-none"
              }`}
              formatCriteria="PDF/JPG/PNG & Max size 10 MB"
              required={true}
              maxFile={1}
              maxSize={10485760}
              initialSelectedFile={nbblData?.gstin_doc || []}
              accept=".pdf, .jpg, .jpeg, .png, application/pdf, image/jpeg, image/png"
            />
          </div>
          {nbblData?.gstin_doc?.[0]?.path && (
            <a
              href={nbblData?.gstin_doc?.[0]?.path}
              download={nbblData?.gstin_doc?.[0]?.path}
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
        <p className="mb-[10px] text-sm text-[#838383]">
          The above information is populated based on the information provided
          in the &#39;Basic Information&#39; section under the &#39;Profile&#39;
          menu. For any modifications, please visit the &#39;Basic
          Information&#39; section
        </p>
      </div>
    </>
  );
};

export default OrgDetails;
