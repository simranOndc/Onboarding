import moment from "moment";
import React, { useEffect, useState } from "react";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import LikeDislike from "../../../common/LikeDislike";
import CommonPopup from "../../../common/popup";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const IntegrationSummary = ({ verticalID, documentID, debouncedQuery }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [description, setDescription] = useState();

  useEffect(() => {
    getData();
  }, [verticalID, documentID, debouncedQuery]);

  const getData = async () => {
    const payload = {
      vertical_type: verticalID,
      resource_type: documentID,
      search: debouncedQuery || "",
    };

    const response = await apiCallPost(URLS.USER_RESOURCE_LIST, payload, true);
    if (response?.data?.status === "success") {
      const column = [];
      let tableHeads = response?.data?.data?.header;
      let tableList = response?.data?.data?.list;
      if (tableList) {
        setTableBody(tableList);
      }
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) => contentRender(item, data, index),
          sortable: false,
        };
        column.push(obj);
      });
      setTableHead(column);
    }
  };

  const contentRender = (item, data, index) => {
    if (item.key == "#") {
      return index + 1;
    } else if (item.key === "created_at") {
      return moment(data.created_at).format("DD/MM/YYYY");
    } else if (item.key === "filepath") {
      return (
        <a href={data[item.key]} target="_blank" rel="noreferrer">
          <ExternalLinkIcon />
        </a>
      );
    } else if (item.key === "isUseful") {
      return (
        <LikeDislike
          resource_id={data?.resource_id}
          is_useful={data?.is_useful}
          getListing={getData}
        />
      );
    } else if (item.key === "description" && data["description"] !== null) {
      return (
        <button
          type="button"
          className="text-colorDarkBlue font-bold"
          onClick={() => OpenViewPopup(data[item.key])}
        >
          View
        </button>
      );
    } else {
      return data[item.key];
    }
  };

  const OpenViewPopup = (data) => {
    setDescription(data);
    setShowViewPopUp(true);
  };

  return (
    <>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="resources-list"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
          />
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No resources are available!
            </div>
          </div>
        )}
      </div>

      {showViewPopUp && (
        <CommonPopup
          setShowInfo={() => setShowViewPopUp(false)}
          title="Description"
          description={description}
          btnOne="Close"
          descriptionClass={"text-center"}
          submitBtn={true}
        />
      )}
    </>
  );
};

export default IntegrationSummary;
