import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import FileUpload from "../FormsFields/FileUpload/FileUpload";
import DownloadIcons from "../icons/DownloadIcons";

const SigningAuthority = ({ nbblData, isEdit, setNBBLData = () => {} }) => {
  const { form_heading, form_wrp, form_col } = tailwindClass;

  const handleChange = (field, value) => {
    setNBBLData((prev) => {
      let updated = { ...prev };
      updated[field] = value;
      return updated;
    });
  };

  return (
    <section>
      <div className={form_heading}>
        <div>
          <span className="pr-[8px]">2.</span>Board Resolution or equivalent
          document for NBBL Agreement Signing Authority
        </div>
      </div>
      <div className={form_wrp}>
        <div className={`mb-[24px] ${form_col}`}>
          <FileUpload
            imageHandler={(data) =>
              handleChange("nbbl_board_resolution_doc", data)
            }
            multiple={false}
            className={`remove-Lable ${
              isEdit ? "" : "disable pointer-events-none"
            }`}
            formatCriteria="PDF/Docx & Max size 5 MB"
            maxFile={1}
            maxSize={5242880}
            initialSelectedFile={nbblData?.nbbl_board_resolution_doc || []}
            accept=".pdf, .doc, .docx, application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          />
        </div>
        {nbblData?.nbbl_board_resolution_doc?.[0]?.path && (
          <a
            href={nbblData?.nbbl_board_resolution_doc?.[0]?.path}
            download={nbblData?.nbbl_board_resolution_doc?.[0]?.path}
          >
            <span
              className={`text-[10px] text-colorLightBlack ml-[12px] pt-[8px] inline-block}`}
            >
              <DownloadIcons />
            </span>
          </a>
        )}
      </div>
    </section>
  );
};

export default SigningAuthority;
