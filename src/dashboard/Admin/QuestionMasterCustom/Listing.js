import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import EditPopup from "./EditPopup";
import swal from "sweetalert";
import moment from "moment/moment";
import TableCrud from "../../../common/tableCrud";
import Modal from "../../../common/Modal";

const Listing = ({
  bodyData,
  listingHandler,
  headerData,
  optionMaster,
  responseOption,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState({});
  useEffect(() => {
    const column = [];
    headerData?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          item.key == "sr_no" ? index + 1 : data[item.key],
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (e) => (
        <>
          <button onClick={() => changeToggle(e)}>Change status</button>
          <br />
          <button onClick={() => openEdit(e)}>Edit</button>
        </>
      ),
    });

    setTableHead(column);
    setTableBody(
      bodyData.map((data) => {
        if (data.created_at) {
          return {
            ...data,
            created_at: moment(data.created_at).format("DD/MM/YYYY"),
          };
        }
        return data;
      })
    );
  }, [bodyData]);

  const changeToggle = async (e) => {
    swal({
      title: "Confirmation",
      text: e.status
        ? "Do you want to Disable the question?"
        : "Do you want to Enable the question?",
        buttons: {
          no: {
            text: "No",
            value: false,
          },
          yes: {
            text: "Yes",
            value: true,
          },
          closeModal: true,
          defeat: false,
        },
      }
    ).then(async (value) => {
      if (value) {
        const payload = {
          question_id: e.question_id,
          status: e.status ? 0 : 1,
        };
        const data = await apiCallPost(
          URLS.POST_QUESTION_STATUS_UPDATE,
          payload,
          true
        );
        if (data?.data?.status === "success") {
          listingHandler();
        }
      }
    });
  };

  const openEdit = (e) => {
    setShowPopup(true);
    setPopupData(e);
  };

  const searchEvent = (value) => {
    console.log(value);
  };
  return (
    <div className="mt-3">
      <div>All Question listing</div>
      <TableCrud
        tHead={tableHead}
        tBody={tableBody}
        searchEvent={searchEvent}
      />
      <Modal
        title="Edit question"
        isShowModal={showPopup}
        setShowModal={() => setShowPopup(false)}
      >
        {showPopup && (
          <EditPopup
            popupData={popupData}
            close={() => setShowPopup(false)}
            listingHandler={listingHandler}
            optionMaster={optionMaster}
            responseOption={responseOption}
          />
        )}
      </Modal>
    </div>
  );
};

export default Listing;
