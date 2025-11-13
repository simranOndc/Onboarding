import moment from "moment";
import React, { useEffect, useState } from "react";
import TableCrud from "../../../../common/tableCrud";
import CloseIcon from "../../../../common/icons/CloseIcon";
import { getStagingColor } from "../../../../utils/common";
import { OtherSPList } from "./styled";

const ServiceProviderModal = ({ spList, openServiceModel }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  useEffect(() => {
    tableRendrer(spList);
  }, []);

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.NPheader ? dataSet?.NPheader : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) =>
          item.key == "status_text"
            ? data[item.key]
            : contentRenderer(data, item),
        cell: (data) => contentRenderer(data, item),
        sortable: true,
      };
      column.push(obj);
    });

    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <span className={`${getStagingColor(data?.status_text)}`}>
          {data?.status_text}
        </span>
      );
    } else if (item.key == "updated_at") {
      return moment(data?.updated_at).format("DD/MM/YYYY HH:MM");
    } else {
      return data[item.key];
    }
  };
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <>
      <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
        <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
          <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-20p">
              <div className="font-bold text-xl text-color[#252C32]">
                View Service Provider
              </div>
              <div
                className="cursor-pointer"
                onClick={() => openServiceModel(false)}
              >
                <CloseIcon />
              </div>
            </div>

            <div className="px-24p py-4p relative overflow-y-auto flex-auto">
              <OtherSPList>
                <TableCrud
                  tHead={tableHead}
                  tBody={tableBody}
                  expandableRows={true}
                  pagination={false}
                  className="other-sp-list border border-colorGreyLight rounded-lg"
                />
              </OtherSPList>
            </div>
            <div className="px-24p pt-12p"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceProviderModal;
