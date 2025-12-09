import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import TextInput from "../FormsFields/TextInput/TextInput";


const SPOCDetails = ({ isEdit, spoc, handleChange = () => { } }) => {
  const { form_wrp, form_col } =
    tailwindClass;
  return (
    <div className={form_wrp}>
      <TextInput
        label="NBBL SPOC Name"
        name="nbbl_spoc_name"
        value={spoc?.nbbl_spoc_name}
        onChange={(e) => handleChange("nbbl_spoc_name", e.target.value)}
        validationType="name"
        errorMessage="Please enter valid NBBL SPOC Name"
        required={true}
        disable={!isEdit}
        className={form_col}
      />
      <TextInput
        label="NBBL SPOC Mobile"
        name="nbbl_spoc_mobile"
        value={spoc?.nbbl_spoc_mobile}
        onChange={(e) => handleChange("nbbl_spoc_mobile", e.target.value)}
        validationType="mobile"
        errorMessage="Please enter valid NBBL SPOC Mobile"
        required={true}
        disable={!isEdit}
        // SHOW_PLACEHOLDER={false}
        className={form_col}
      />

      <TextInput
        label="NBBL SPOC Email Address"
        name="nbbl_spoc_email"
        value={spoc?.nbbl_spoc_email}
        onChange={(e) => handleChange("nbbl_spoc_email", e.target.value)}
        validationType="email"
        errorMessage="Please enter valid NBBL SPOC Email Address"
        required={true}
        disable={!isEdit}
        // SHOW_PLACEHOLDER={false}
        className={form_col}
      />
    </div>
  )
}
export default SPOCDetails;