import DateInput from "../../../../../common/FormsFields/DateInput/DateInput";
import { tailwindClasess } from "../tailwindClasess";
import NestedDropdownInput from "../../../../../common/FormsFields/NestedDropdownInput";
import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import { DropDownWrp } from "../../styled";

const DirectCustomerForm = (props) => {
  const { viewData, handleChange, metaData } = props;
  const { first_field, middle_field, rows } = tailwindClasess;

  return (
    <>
      <div className={rows}>
        <div className={first_field}>
          <TextInput
            className=""
            label="Name "
            name="name"
            validationType="name"
            value={viewData?.name}
            onChange={(e) => {
              handleChange(e.target.value, "name");
            }}
            errorMessage="Please enter valid Name"
            required={true}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        <div className={middle_field}>
          <TextInput
            label="Email Address "
            name="email_address"
            validationType="email"
            value={viewData?.email_address}
            onChange={(e) => {
              if (e.target.value.slice(0, 1) != "-")
                handleChange(e.target.value, "email_address");
            }}
            errorMessage="Please enter valid Email Address"
            className="padding-right-9"
            required={true}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        <div className={first_field}>
          <TextInput
            label="Mobile Number "
            name="mobile"
            value={viewData?.mobile}
            validationType={"mobile"}
            onChange={(e) => handleChange(e.target.value, "mobile")}
            errorMessage="Please enter valid Mobile Number"
            className="padding-right-9 mobileNoInput"
            required={true}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
      </div>
      <div className={rows}></div>
      <div className={rows}>
        <div className={first_field}>
          <TextInput
            className=""
            label="Registered By"
            name="registered_by"
            validationType="name"
            value={viewData?.registered_by}
            onChange={(e) => {
              handleChange(e.target.value, "registered_by");
            }}
            errorMessage="Please enter valid Registered By"
            required={true}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        
        <div className={middle_field}>
          
          <DropDownWrp>
          <NestedDropdownInput
            value={viewData?.category || []}
            onChange={(e) => handleChange(e, "category")}
            options={metaData?.categories || []}
            disable={true}
            placeholder={" "}
            label="Category (Product/Service as listed on ONDC)"
            validateSelf={true}
            required={true}
            SHOW_PLACEHOLDER={false}
            // errorMessage={
            //   "Please select Domains/ Category that you intend to enable on ONDC"
            // }
            // passLabelValueOptions={(e) => {
            //   setChildOption(e);
            // }}
          />
          </DropDownWrp>
         
        </div>
      
        <div className={`mb-[24px] ${first_field}`}>
          <DateInput
            name="Date of Order"
            passDateToComponent={(e) => handleChange(e, "date_of_order")}
            selectedDate={
              viewData?.date_of_order ? new Date(viewData.date_of_order) : ""
            }
            dateFormat="d MMMM, yyyy h:mm aa"
            disabled={true}
            required={true}
            validationType="date"
            errorMessage="Select valid Date of Order"
            SHOW_PLACEHOLDER={false}
          />
        </div>
      </div>
      <div className={rows}>
        <div className={first_field}>
          <TextInput
            className=""
            label="Order ID"
            name="order_id"
            validationType="name"
            value={viewData?.order_id}
            onChange={(e) => handleChange(e.target.value, "order_id")}
            errorMessage="Please enter valid Order ID"
            required={true}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        <div className={middle_field}>
          <TextInput
            label="Order Value (in INR)"
            name="order_value"
            validationType=""
            value={viewData?.order_value}
            onChange={(e) => handleChange(e.target.value, "order_value")}
            className="padding-right-9"
            disable={true}
            required={false}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        <div className={first_field}>
          <TextInput
            label="Grievance / Ticket number as received from Buyer App"
            name="grievance_ticket"
            value={viewData?.grievance_ticket}
            onChange={(e) => handleChange(e.target.value, "grievance_ticket")}
            validationType="text"
            errorMessage="Please enter valid Grievance / Ticket number as received from Buyer App"
            className="mobileNoInput"
            required={true}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
      </div>
      <div className={rows}>
        <div className={first_field}>
          <TextInput
            className=""
            label="Item/services purchased"
            name="item_services"
            validationType=""
            value={viewData?.item_services}
            onChange={(e) => handleChange(e.target.value, "item_services")}
            required={false}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        <div className={middle_field}>
          <TextInput
            label="Name of Seller / Seller App"
            name="name_seller"
            validationType=""
            value={viewData?.name_seller}
            onChange={(e) => handleChange(e.target.value, "name_seller")}
            className=""
            required={false}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
        <div className={first_field}>
          <TextInput
            label="FSSAI License No."
            name="fassai_license"
            value={viewData?.fassai_license}
            onChange={(e) => handleChange(e.target.value, "fassai_license")}
            validationType=""
            className=""
            required={false}
            disable={true}
            SHOW_PLACEHOLDER={false}
          />
        </div>
      </div>
    </>
  );
};

export default DirectCustomerForm;
