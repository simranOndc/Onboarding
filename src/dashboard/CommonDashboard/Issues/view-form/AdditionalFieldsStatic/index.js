import FileUpload from "../../../../../common/FormsFields/FileUpload/FileUpload-v2";
import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import CKEditorWithMentions from "../../../../../common/MentionWitEditor";
import { allowedTypes } from "../../../../../utils/common";
import { tailwindClasess } from "../tailwindClasess";
const { rows } = tailwindClasess;

const AdditionalFieldsStatic = ({
  viewData,
  handleChange,
  RAISE_FORM = false,
  usersList = [],
}) => {
  return (
    <div>
      <div className={` px-[8px] ${rows}`}>
        <TextInput
          label="Summary"
          name="summary"
          value={viewData?.summary}
          onChange={(e) => handleChange(e.target.value, "summary")}
          validationType=""
          className=""
          required={true}
          SHOW_PLACEHOLDER={false}
          disable={!RAISE_FORM}
          allowSpecialCharacters={true} // Allow special characters for this textbox
        />
      </div>
      <div className={` px-[8px] ${rows}`}>
        <CKEditorWithMentions
          users={usersList}
          initialData={!RAISE_FORM ? viewData?.detailed_description : ""}
          onChange={(content) => handleChange(content, "editor_details")}
          onMentionsChange={(mentions) => {
            handleChange(mentions, "mention_list");
          }}
          editorStyle={{ width: "100%", marginBottom: "20px" }}
          label="Details"
          required={true}
          disable={!RAISE_FORM}
        />
      </div>
      {(viewData?.attachment?.[0]?.url || RAISE_FORM) && (
        <div className={` px-[8px] ${rows} ${RAISE_FORM ? "" : "mb-[20px]"}`}>
          <FileUpload
            imageHandler={(data) => handleChange(data, "attachment")}
            showHeading={true}
            subFormatCriteria="You can also upload multiple files"
            multiple={true}
            className=""
            formatCriteria="PDF/Docx/Png/Jpeg/Heic/xlsx/xls/ppt/pptx/Json/CSV/MP3/MP4 & Max size 20 MB"
            maxFile={10}
            maxSize={20 * 1024 * 1024}
            initialSelectedFile={viewData?.attachment || []}
            accept={allowedTypes.join(",")}
            downloadIcon={RAISE_FORM ? false : true}
            deleteIcon={RAISE_FORM ? RAISE_FORM : false}
            hideField={RAISE_FORM ? false : true}
          />
        </div>
      )}
    </div>
  );
};

export default AdditionalFieldsStatic;
