import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Modal from "../Modal";
import moment from "moment";

const ROWS_PER_PAGE = 20; // Default rows per page

const TableCrud = ({
  tHead = [],
  tBody = [],
  searchEvent = () => {},
  statusPopupData,
  statusPopupClose = () => {},
  statusPopupSubmit = () => {},
  className,
  expandableRows = false,
  expandableRowsComponent = () => {},
  onRowExpandToggled = () => {},
  expandableRowExpanded = () => {},
  onRowClicked = () => {},
  handleSort = () => {},
  pagination = true,
  onChangeRowsPerPage = () => {},
  onChangePage = () => {},
  totalPages = "",
  paginationPerPage = "",
  paginationServer = false,
  innerClass = "",
  conditionalRowStyles = [],
}) => {
  const searchKey = null; // State for storing search key
  const [selectedStatus, setSelectedStatus] = useState(""); // State for storing selected status

  // Effect to set selected status
  useEffect(() => {
    if (statusPopupData) {
      setSelectedStatus(statusPopupData?.status);
    }
  }, [statusPopupData]);

  // Effect to call searchEvent on searchKey change
  useEffect(() => {
    if (searchKey) {
      searchEvent(searchKey);
    }
  }, [searchKey]);

  // Function to handle status change submit
  const statusChangeSubmit = async (e) => {
    e.preventDefault();
    statusPopupSubmit(selectedStatus);
  };

  // Function to handle sorting
  // Date sorting was not working with the default sort function because our date format is not ISO.
  // To fix this, we are manually parsing the date strings (format: DD/MM/YYYY HH:mm) using moment.js
  const sortFunction = (rows, selector, direction) => {
    return rows.sort((a, b) => {
      let aField = selector(a);
      let bField = selector(b);

      // Try to parse as date using moment (adjust format as needed)
      const aDate = moment(aField, "DD/MM/YYYY HH:mm", true);
      const bDate = moment(bField, "DD/MM/YYYY HH:mm", true);

      if (aDate.isValid() && bDate.isValid()) {
        return direction === "desc"
          ? bDate.valueOf() - aDate.valueOf()
          : aDate.valueOf() - bDate.valueOf();
      }

      // Fallback: string/number comparison
      if (typeof aField === "string") aField = aField.toLowerCase();
      if (typeof bField === "string") bField = bField.toLowerCase();

      if (aField > bField) return direction === "desc" ? -1 : 1;
      if (aField < bField) return direction === "desc" ? 1 : -1;
      return 0;
    });
  };

  return (
    <>
      <div className={`crud_tbale ${className}`}>
        <DataTable
          columns={tHead}
          data={tBody}
          pagination={pagination}
          expandableRows={expandableRows}
          expandableRowsComponent={expandableRowsComponent}
          onRowExpandToggled={onRowExpandToggled}
          expandableRowExpanded={expandableRowExpanded}
          onRowClicked={onRowClicked}
          paginationPerPage={
            paginationPerPage ? paginationPerPage : ROWS_PER_PAGE
          }
          onSort={handleSort}
          paginationServer={paginationServer}
          paginationTotalRows={totalPages}
          onChangeRowsPerPage={onChangeRowsPerPage}
          onChangePage={onChangePage}
          sortFunction={sortFunction}
          className={innerClass}
          conditionalRowStyles={conditionalRowStyles}
        />
      </div>
      <Modal
        title={"Change Status"}
        isShowModal={statusPopupData?.statusPopup}
        setShowModal={statusPopupClose}
      >
        <form onSubmit={statusChangeSubmit}>
          <select
            onChange={(e) => setSelectedStatus(e.target.value)}
            value={selectedStatus}
          >
            <option disabled selected value={""}>
              Select
            </option>
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>
          <div className="form-group">
            <button type="submit">Submit</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default TableCrud;
