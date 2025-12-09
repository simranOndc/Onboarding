import { useState, useEffect } from "react";
import BackArrowIcon from "../../../../common/icons/BackArrowIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { tailwindClasess } from "./tailwindClasess";
import { useNavigate } from "react-router-dom";
import StaticFields from "../view-form/StaticFields";
import { useDispatch, useSelector } from "react-redux";
import { apiCallPost, fileCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import {
  KEY_ALL_ISSUES,
  KEY_BY_ME,
  KEY_ONDC_ISSUES,
  KEY_PARTICIPANT_ISSUES,
} from "../../../../utils/common";
import AdditionalFieldsStatic from "../view-form/AdditionalFieldsStatic";
import ParticipantIssues from "../view-form/ParticipantIssues";
import { checkValidationError, makeSubmitPayload } from "./utils";
import CommonPopup from "../../../../common/popup";
import moment from "moment";
import {
  updateIssueTab,
  updateIssueType,
} from "../../../../redux/issues/issuesSlice";
import { getUsersList } from "../constants.js";
import { useReloadWarning } from "../../../../common/useReloadWarning";

const { wrapper, heading, CenterBtn } = tailwindClasess;

const NewIssue = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Get user data
  const isAdmin = userData.is_admin; // Check if user is admin
  const [formData, setFormData] = useState({});
  const [metaData, setMetaData] = useState({});
  const [submittedGrievanceID, setSubmittedGrievanceID] = useState("");
  const [usersList, setUsersList] = useState([]);
  const [, setIsFormDirty] = useReloadWarning();

  useEffect(() => {
    getMetaData();
  }, [
    formData?.issue_type,
    formData?.issue_category?.value,
    formData?.raised_for?.value,
  ]);

  useEffect(() => {
    fetchUsers();
  }, [formData?.raised_for?.value, formData?.issue_type]);

  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      setIsFormDirty(true);
    }
  }, [formData]);

  const fetchUsers = async () => {
    const payload = {
      raised_by_id: metaData?.raised_by_id,
      raised_for_id: formData?.raised_for?.value,
      issue_type:
        formData?.issue_type === KEY_ONDC_ISSUES
          ? 3
          : formData?.issue_type === KEY_PARTICIPANT_ISSUES
          ? 2
          : "",
      raised_by_user_type: metaData?.raised_by_user_type,
    };
    const _users = await getUsersList(isAdmin, payload);
    setUsersList(_users);
  };

  const getMetaData = async (
    search = "",
    callback = () => {},
    showLoading = true
  ) => {
    const payload = {
      issue_type:
        formData?.issue_type === KEY_ONDC_ISSUES
          ? 3
          : formData?.issue_type === KEY_PARTICIPANT_ISSUES
          ? 2
          : "",

      issue_category: formData?.issue_category?.value || "",
      raised_for_id: formData?.raised_for?.value || "",
      search,
      is_admin: isAdmin,
    };
    const data = await apiCallPost(
      isAdmin ? URLS.ADMIN_GRIEVANCE_RAISE_META : URLS.NP_GRIEVANCE_RAISE_META,
      payload,
      true,
      showLoading
    );
    if (data?.data?.status == "success") {
      setMetaData(data?.data?.data);
      if (search) {
        callback(data?.data?.data?.raised_for);
        return data?.data?.data?.raised_for;
      }
    } else {
      callback([]);
      return [];
    }
  };

  const handleChange = (value, field) => {
    setFormData((_formData) => {
      _formData[field] = value;
      if (field == "status") {
        _formData["state"] = "";
      } else if (field == "expected_response_time") {
        _formData["expected_resolution_time"] = "";
      } else if (field == "issue_type") {
        _formData.raised_for = "";
        _formData.raised_for_config = "";
        _formData.issue_category = "";
        _formData.issue_subcategory = "";
      } else if (field == "raised_for") {
        _formData.raised_for_config = "";
        _formData.Linked_issue = "";
      } else if (field == "issue_category") {
        _formData.issue_subcategory = "";
        if (value?.expected_resolution_time) {
          _formData.expected_resolution_time = moment()
            .add("hours", value?.expected_resolution_time)
            .set({ hour: 23, minute: 59 });
        }
        if (value?.expected_response_time) {
          _formData.expected_response_time = moment()
            .add("hours", value?.expected_response_time)
            .set({ hour: 23, minute: 59 });
        }
      }
      return { ..._formData };
    });
  };

  const submitForm = async () => {
    if (!checkValidationError(formData)) {
      const formDataPayload = makeSubmitPayload(formData, isAdmin);

      const data = await fileCallPost(
        isAdmin
          ? URLS.ADMIN_GRIEVANCE_RAISE_FORM
          : URLS.NP_GRIEVANCE_RAISE_FORM,
        formDataPayload,
        true
      );
      if (data?.data?.status == "success") {
        setIsFormDirty(false);
        setSubmittedGrievanceID(data?.data?.data?.grievance_id);
      }
    }
  };

  return (
    <div
      className={
        isAdmin
          ? "admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p"
          : " "
      }
    >
      <div className="container">
        <div className={heading}>
          {" "}
          <span
            className="mx-[8px] cursor-pointer"
            onClick={() => navigate(-1)}
          >
            <BackArrowIcon />{" "}
          </span>
          New Issue
        </div>
        <div className={wrapper}>
          <div className="w-full flex items-center text-[#606161] font-bold flex-wrap">
            <span className="w-full sm:w-[10%] text-[#838383] font-normal">
              Raised By :
            </span>
            {metaData?.raised_by}
          </div>
        </div>
        <div className={wrapper}>
          <StaticFields
            issueCategory={formData?.issue_category?.value}
            issueType={formData?.issue_type}
            formData={formData}
            viewData={formData}
            setFormData={setFormData}
            handleChange={handleChange}
            isReply={false}
            isAdmin={isAdmin}
            metaData={metaData}
            RAISE_FORM={true}
            getMetaData={getMetaData}
          />
          {formData?.issue_category?.value === 11 ||
          formData?.issue_category?.value === 14 ? (
            <ParticipantIssues
              formData={formData}
              handleChange={handleChange}
              RAISE_FORM={true}
              metaData={metaData}
            />
          ) : (
            ""
          )}
          <AdditionalFieldsStatic
            viewData={formData}
            handleChange={handleChange}
            RAISE_FORM={true}
            usersList={usersList}
          />
          <div className={CenterBtn}>
            <div className="w-[300px]">
              <SubmitBtn
                type="submit"
                className={"button-outline"}
                name="Cancel"
                onClickFunc={() => {
                  let url = isAdmin ? "/admin/issues" : "/issues";
                  navigate(url);
                }}
              />
            </div>
            <div className={"w-[300px]"}>
              <SubmitBtn
                type="submit"
                name="Submit"
                className={`${checkValidationError(formData) && "disable"}`}
                onClickFunc={() => submitForm()}
              />
            </div>
          </div>
        </div>
      </div>
      {submittedGrievanceID && (
        <CommonPopup
          title={""}
          setShowInfo={() => {
            dispatch(updateIssueType(KEY_BY_ME));
            dispatch(
              updateIssueTab(isAdmin ? KEY_ONDC_ISSUES : KEY_ALL_ISSUES)
            );
            let url = isAdmin ? "/admin/issues" : "/issues";
            navigate(url);
          }}
          descriptionClass="justify-center flex"
          submitBtn={true}
          btnOne={"Close"}
          btnOneClass="btn primary-btn"
        >
          <div>
            <div className="text-center mb-2">
              <img
                className="w-[80px] md:w-[120px]"
                src="/img/check-mark-verified.gif"
                alt=""
              />
            </div>
            <div className="font-bold text-center">
              Issue {submittedGrievanceID} created successfully
            </div>
          </div>
        </CommonPopup>
      )}
    </div>
  );
};

export default NewIssue;
