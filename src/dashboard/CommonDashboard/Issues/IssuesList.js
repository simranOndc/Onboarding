import TableCrud from "../../../common/tableCrud";
import { NpMailList } from "./styled";
import { useNavigate } from "react-router-dom";
import { KEY_ALL_ISSUES } from "../../../utils/common";
import { issuesType } from "./constants";

const IssuesList = ({
  tableHead,
  tableBody,
  paginationPerPage,
  totalPages,
  onChangeRowsPerPage,
  onChangePage,
  isClosedOpen,
  isAdmin,
  issueType,
  issueTab,
  issuesListSortHandler,
  conditionalRowStyles = [],
}) => {
  const navigate = useNavigate();

  const getIssueTabID = (tabID) => {
    let selected = issuesType?.find((data) => data.keyId === tabID);
    return selected.id;
  };

  const handleRowClick = (row) => {
    navigate(
      `/view-issues?issueType=${issueType}&issueTab=${
        issueTab == KEY_ALL_ISSUES ? getIssueTabID(row?.tab_type) : issueTab
      }&grievanceId=${row?.grievance_id}${
        isClosedOpen ? `&isClosed=${isClosedOpen}` : ""
      }${isAdmin ? `&organisationId=${row.raised_for_id}` : ""}`
    );
  };

  return (
    <div
      className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full`}
    >
      <NpMailList>
        {tableBody.length ? (
          <TableCrud
            className="complianceList cursor-pointer"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
            expandableRows={false}
            onRowClicked={handleRowClick}
            paginationServer
            paginationPerPage={paginationPerPage}
            totalPages={totalPages}
            onChangeRowsPerPage={onChangeRowsPerPage}
            onChangePage={onChangePage}
            handleSort={issuesListSortHandler}
            conditionalRowStyles={conditionalRowStyles}
          />
        ) : (
          ""
        )}
      </NpMailList>
    </div>
  );
};

export default IssuesList;
