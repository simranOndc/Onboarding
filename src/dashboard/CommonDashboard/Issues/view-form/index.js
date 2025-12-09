import {
  KEY_DIRECT_CUSTOMER_ISSUES,
  KEY_ONDC_ISSUES,
  KEY_PARTICIPANT_ISSUES,
} from "../../../../utils/common";
import DirectCustomerForm from "./DirectCustomerForm";
import ParticipantIssues from "./ParticipantIssues";
import StaticFields from "./StaticFields";
import AdditionalFieldsStatic from "./AdditionalFieldsStatic";
import { useLocation } from "react-router-dom";

const ViewForm = (props) => {
  const {
    issueType,
    issueTab,
    formData,
    setFormData,
    handleChange,
    isEdit,
    metaData,
    grievanceId,
    organisationId,
    getViewFormData,
    viewData,
    isAdmin,
    is_closed,
    getMetaData,
  } = props;

  const location = useLocation();
  return (
    <>
      <StaticFields
        formData={formData}
        setFormData={setFormData}
        handleChange={handleChange}
        isEdit={isEdit}
        grievanceId={grievanceId}
        organisationId={organisationId}
        getViewFormData={getViewFormData}
        isAdmin={isAdmin}
        metaData={metaData}
        viewData={viewData}
        RAISE_FORM={false}
        is_closed={is_closed}
        tab={issueType}
        issueType={issueTab}
        issueCategory={formData?.issue_category?.value}
        getMetaData={getMetaData}
      />
      {issueTab == KEY_DIRECT_CUSTOMER_ISSUES && (
        <DirectCustomerForm
          handleChange={handleChange}
          viewData={viewData}
          metaData={metaData}
        />
      )}
      {(formData["issue_category"]?.value == 11 ||
        formData["issue_category"]?.value == 14) &&
        (issueTab == KEY_PARTICIPANT_ISSUES || issueTab == KEY_ONDC_ISSUES) && (
          <ParticipantIssues formData={viewData} />
        )}
      <AdditionalFieldsStatic
        viewData={viewData}
        handleChange={handleChange}
        RAISE_FORM={location.pathname === "/view-issues" ? false : true}
      />
    </>
  );
};

export default ViewForm;
