import { useContext, useState } from "react";
import { tailwindClass } from "./tailwindClasses";
import { Link } from "react-router-dom";
import CloseIcon from "../icons/CloseIcon";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";
import { KEY_ONDC_ISSUES, KEY_PARTICIPANT_ISSUES } from "../../utils/common";

const { question_help, container, cross_icon } = tailwindClass;

const RaiseIssueBtn = ({ callFrom = "", id }) => {
  const accessPermissions = useContext(PermissionContext)?.accessPermissions;

  const [hide, setHide] = useState(true);

  const redirection = () => {
    if (!callFrom) {
      return "/issue-form";
    } else {
      let query = "/issue-form?raise_by_config=" + id;
      if (callFrom === "integration") {
        query += "&call=integration";
      } else {
        query += "&call=operation";
      }
      return query;
    }
  };
  const hasIssueAccess =
    accessPermissions?.["manage-issues"]?.[KEY_ONDC_ISSUES] ||
    accessPermissions?.["manage-issues"]?.[KEY_PARTICIPANT_ISSUES];

  return (
    hasIssueAccess && (
      <div className={container}>
        {hide ? (
          <span onClick={() => setHide(false)} className={question_help}>
            ?
          </span>
        ) : (
          <div>
            <span className={cross_icon} onClick={() => setHide(true)}>
              <CloseIcon />
            </span>
            <Link
              to={redirection()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 flex flex-col items-center justify-center"
            >
              <span className={question_help}>?</span>
              <span className="text-colorLightBlack text-sm font-bold">
                Request help
              </span>
            </Link>
          </div>
        )}
      </div>
    )
  );
};

export default RaiseIssueBtn;
