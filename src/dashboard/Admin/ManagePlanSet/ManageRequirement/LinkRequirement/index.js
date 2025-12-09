import { useEffect, useState } from "react";
import CheckboxInput from "../../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput/index";
import SearchField from "../../../../../common/FormsFields/SearchField";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../../common/submitBtn/index";
import TableCrud from "../../../../../common/tableCrud";
import { apiCallPost } from "../../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";
import { LinkRequirementList } from "../../style/styled";

const LinkRequirementPopup = ({
  setShowLinkRequirement,
  formData,
  meta,
  setmsg,
  getList,
}) => {
  const initialState = {
    vertical_type: "",
    stage: "",
  };

  const [dropDownValue, setDropDownValue] = useState(initialState); // drop down value
  const [tableData, setTableData] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [selectedRows, setSelectedRows] = useState({}); // for checked unchecked

  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.obligation_id = formData?.obligation_id;
        payload.search = debouncedQuery;
        payload.stage = dropDownValue?.stage?.value;
        payload.vertical_type = dropDownValue?.vertical_type?.value;
        payload.module = formData?.module;
      }
      const res = await apiCallPost(
        URLS.DEPENDENT_OBLIGATION_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item?.title,
            searchY: item?.obligation_id,
          };
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  useEffect(() => {
    getLinkList();
  }, [searchKey, dropDownValue]);

  const getLinkList = async () => {
    const payload = {
      search: searchKey,
      obligation_id: formData?.obligation_id,
      stage: Number(dropDownValue?.stage?.value),
      vertical_type: Number(dropDownValue?.vertical_type?.value),
      module: formData?.module,
    };
    const data = await apiCallPost(
      URLS.DEPENDENT_OBLIGATION_LIST,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setTableData(data.data.data);
      // for checked
      const lists = data?.data?.data?.list;
      const _selectedrows = { ...selectedRows };
      lists.forEach((row) => {
        if (row.is_linked) {
          _selectedrows[row.obligation_id] = true;
        }
      });
      setSelectedRows(_selectedrows);
    }
  };

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData, selectedRows]);

  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "checkbox") {
      tableHeads.unshift({ title: "", key: "checkbox" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };

      column.push(obj);
    });

    setTableHead(column);
  };

  const handleCheckboxChange = (event, data) => {
    setSelectedRows((prev) => {
      return {
        ...prev,
        [data.obligation_id]: prev[data.obligation_id] ? false : true,
      };
    });
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "checkbox") {
      return (
        <CheckboxInput
          className="w-24p h-24p mb-0 mx-auto"
          name={`checkbox_${index}`}
          checked={selectedRows[data.obligation_id]}
          onChange={(event) => handleCheckboxChange(event, data)}
        />
      );
    } else if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "title") {
      return <div dangerouslySetInnerHTML={{ __html: data[item.key] }}></div>;
    } else {
      return data[item.key];
    }
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowLinkRequirement(false);
  };

  const changeHandler = (name, value) => {
    setDropDownValue((prev) => {
      return { ...prev, [name]: value };
    });
  };
  // extracting dependent_obligation_ids for payloads
  const dependent_obligation = [];
  for (let [key, value] of Object.entries(selectedRows)) {
    if (value) {
      dependent_obligation.push(Number(key));
    }
  }

  const submitHandler = async () => {
    document.body.classList.remove("overflow-hidden");

    const payload = {
      obligation_id: formData?.obligation_id,
      dependent_obligation_ids: dependent_obligation,
    };
    const res = await apiCallPost(
      URLS.ADMIN_DEPENDENT_OBLIGATION_LINK,
      payload
    );
    if (res.status === 200) {
      setmsg({
        status: true,
        msg: res.data.data.message || "Created Successfully",
        isSuccess: true,
      });

      handleClosePopup();
      getLinkList(); // to update list
      getList();
    }
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              Link Other Requirement
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p py-4p relative overflow-y-auto flex-auto">
            <div className="px-1 py-8p mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap md:flex-nowrap">
              <span className="font-bold text-[#484D68] mr-1 shrink-0">
                Requirement Title:
              </span>
              <span className="text-colorDarkGrey inline-flex">
                {formData?.title}
              </span>
            </div>

            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Vertical Type"
                name="vertical_type"
                placeholder="Vertical Type"
                value={dropDownValue.vertical_type}
                options={meta.vertical}
                required
                onChange={(selectedOption) =>
                  changeHandler("vertical_type", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select vertical"
              />

              <DropdownInput
                title="Stage"
                name="stage_type"
                placeholder="Stage"
                value={dropDownValue.stage}
                options={meta.staging}
                onChange={(selectedOption) =>
                  changeHandler("stage", selectedOption)
                }
                required={true}
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select stage type"
              />
            </div>
            <div className="w-full mb-24p">
              <SearchField
                label="Requirement Search"
                className=""
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
              />
            </div>
            <LinkRequirementList>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                className="link-requirement-list border border-colorGreyLight rounded-lg"
              />
            </LinkRequirementList>
          </div>
          <div className="p-24p pt-20p grid grid-cols-2 gap-12p md:gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Link"
              onClickFunc={() => submitHandler()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkRequirementPopup;
