import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Modal from "../Modal";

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
  const sortFunction = (rows, selector, direction) => {
    return rows.sort((a, b) => {
      // use the selector to resolve your field names by passing the sort comparators
      const aField =
        typeof selector(a) == "string"
          ? selector(a).toLowerCase()
          : selector(a);
      const bField =
        typeof selector(b) == "string"
          ? selector(b).toLowerCase()
          : selector(b);
      let comparison = 0;

      if (aField > bField) {
        comparison = 1;
      } else if (aField < bField) {
        comparison = -1;
      }

      return direction === "desc" ? comparison * -1 : comparison;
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
