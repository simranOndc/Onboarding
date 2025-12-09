import { useContext, useEffect, useState } from "react";
import FilterPopup from "../../../../common/FilterPopup";
import SearchField from "../../../../common/FormsFields/SearchField";
import Breadcrum from "../../../../common/breadCrum";
import FilterIcon from "../../../../common/icons/FilterIcon";
import CommonPopup from "../../../../common/popup";
import SubmitBtn from "../../../../common/submitBtn";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import {
  GET_RESPONSE_TYPES_CODE,
  isEmpty,
  SUBSCRIBER_ID,
} from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateRequirement from "./CreateRequirement";
import LinkRequirementPopup from "./LinkRequirement";
import RequirementTable from "./RequirementTable";
import UpdateRequirement from "./UpdateRequirement";
import ViewRequirement from "./ViewRequirement";
import { inputsJSON } from "./utils";

const ManageRequirement = () => {
  const [tabsData, setTabsData] = useState([]);
  const [listing, setListing] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [isCreateRequirementPopup, setIsCreateRequirementPopup] =
    useState(false);
  const [viewForm, setViewForm] = useState({ status: false });

  const [updateForm, setUpdateForm] = useState(false);
  const initialFormState = {
    title: "",
    tooltip: "",
    remarks: "",
    status: 1,
    resource_link: [],
    stage: "",
    vertical_type: 0,
    tags: "",
    module: 0,
    add_to_profile: 0,
    is_editable_profile: 0,
    is_compiled_by_sp: 0,
    role_type_id: "",
    input_type: [],
    is_demo_type: 0,
    is_auto_verified: 0,
    add_to_infohub: 0,
    list_sequence_number: "",
  };
  const [formData, setFormData] = useState(initialFormState);

  const [tags, setTags] = useState();
  const [tagsList, setTagsList] = useState([]);
  const [inputType, setInputType] = useState([
    {
      input: "",
      AddToProfile: "",
      isEditable: "0",
      isDeclare: "",
      label: "",
      value: "",
    },
  ]);
  const [meta, setMeta] = useState([
    { vertical: [], status: [], staging: [], spType: [], responseType: [] },
  ]);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [resetSearch, setResetSearch] = useState(false);
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [msg, setMsg] = useState({ status: false, msg: "", isSuccess: false });
  const [deletedInputFieldArr, setDeletedInputFieldArr] = useState([]);
  const [inputTypeHasError, setInputTypeHasError] = useState([]);
  const [showLinkRequirement, setShowLinkRequirement] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [isCopied, setIsCopied] = useState(false);
  const [totalPages, setTotalPages] = useState("");
  const [perPage, setPerPage] = useState(20);

  // Fetch meta data on component mount
  useEffect(() => {
    const getList = async () => {
      const res = await apiCallPost(URLS.REQUIREMENT_META, {}, true);
      if (res?.data?.status === "success") {
        const result = res?.data?.data;
        if (res?.data?.data.vertical) {
          let vertical_type = res?.data?.data.vertical;
          if (vertical_type) {
            const updatedData = vertical_type.map((tab, index) => {
              if (index === 0) {
                return { ...tab, selected: true };
              } else {
                return { ...tab, selected: false };
              }
            });
            setTabsData(updatedData);
          }
        }
        setMeta(result);
        updateFilterDropdownOptions(result, false);
      }
    };
    getList();
  }, []);

  // Fetch list on dependency change
  useEffect(() => {
    getList();
  }, [tabsData, searchKey, filtersPayload]);

  // Fetch auto-complete options
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        if (tabsData) {
          const currentTab = tabsData?.filter((item) => item?.selected);
          payload.search = debouncedQuery;
          payload.vertical_type = currentTab?.[0]?.value;
        }

        const res = await apiCallPost(
          URLS.REQUIREMENT_LIST,
          payload,
          true,
          false
        );
        if (res?.status === 200 && res?.data?.data) {
          let options = [];
          res?.data?.data?.list?.map((item) => {
            let obj = {
              searchX: item?.obligation_id?.toString(),
              searchY: item?.title,
            };
            options.push(obj);
          });
          setAutoCompleteOptions(options);
        }
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Fetch list with filters
  const getList = async (filters = filtersPayload, page = 1, perPage = 20) => {
    if (tabsData) {
      const currentTab = tabsData?.filter((item) => item?.selected);
      await getTableList(
        currentTab?.[0]?.value,
        searchKey,
        filters,
        page,
        perPage
      );
    }
  };

  // Update filter dropdown options
  const updateFilterDropdownOptions = (filterMetaDatas = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
      setFiltersPayload({});
    }
    const _filterInputs = filterInputs.map((input) => {
      const options = filterMetaDatas[input?.fetchKey];
      if (input.type === "dropdown") {
        return {
          ...input,
          options: options?.length ? options : input?.options || [],
          value: reset ? "" : input?.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  // Fetch table list data
  const getTableList = async (
    vertical_type,
    searchKey = "",
    filters = filtersPayload,
    page,
    perPage
  ) => {
    if (vertical_type != undefined) {
      const payload = {
        vertical_type: vertical_type,
        search: searchKey,
        filters,
        page_number: page,
        page_size: perPage,
      };
      const data = await apiCallPost(URLS.REQUIREMENT_LIST, payload, true);
      if (data?.data?.status === "success") {
        setListing(data?.data?.data);
        setTotalPages(data?.data?.data?.totalRecords);
      }
    }
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    const currentTab = tabsData?.filter((item) => item?.selected);
    getTableList(
      currentTab?.[0]?.value,
      searchKey,
      filtersPayload,
      1,
      perPageNum
    );
  };
  const handlePageChange = (pageNum) => {
    const currentTab = tabsData?.filter((item) => item?.selected);
    getTableList(
      currentTab?.[0]?.value,
      searchKey,
      filtersPayload,
      pageNum,
      perPage
    );
  };

  // Handle tab change
  const changeTab = async (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.value == id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };

  // Handle create requirement popup visibility
  const handelCreateRequirementPopup = () => {
    setIsCreateRequirementPopup(!isCreateRequirementPopup);
    setFormData(initialFormState);
    setTagsList([]);
    setInputType([
      {
        input: "",
        AddToProfile: "",
        isEditable: "0",
        isDeclare: "",
        label: "",
        value: "",
      },
    ]);
    if (!isCreateRequirementPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Handle value changes from child components
  const setChildToParentValue = (value) => {
    setIsCreateRequirementPopup(value);
  };

  // Handle form field changes
  const onChangeHandler = (key, value) => {
    if (formData?.module == 1 || formData?.module == 2) {
      setFormData({ ...formData, [key]: value, ["stage"]: null });
    } else {
      setFormData({ ...formData, [key]: value });
    }
  };

  // Submit obligation form
  const submitObligation = async () => {
    if (inputType.length >= 1) {
      let formattedInputType = inputType?.map((item) => {
        let newInputObj = {};
        let newobj = {};
        newInputObj.response_type = GET_RESPONSE_TYPES_CODE(item?.input);
        if (!SUBSCRIBER_ID.includes(item?.input)) {
          newobj["label"] = item?.label;
        }
        if (item?.options && !SUBSCRIBER_ID.includes(item?.input)) {
          newobj["options"] = item?.options || "";
        }
        newInputObj["isEditable"] =
          item?.isEditable != "" ? Number(item?.isEditable) : 0;
        newInputObj["AddToProfile"] =
          item?.AddToProfile != "" ? Number(item?.AddToProfile) : 0;
        newInputObj["isDeclare"] =
          item?.isDeclare != "" ? Number(item?.isDeclare) : 0;
        newInputObj.data = newobj;
        return newInputObj;
      });

      const hasError = await validateInputType(formattedInputType);

      if (!hasError.includes(true)) {
        const data = {
          title: formData?.title,
          tooltip: formData?.tooltip || "",
          remarks: formData?.remarks || "",
          status: formData?.status,
          resource_link: formData?.resource_link?.map((item) => item?.value),
          stage:
            formData?.module == 1
              ? null
              : formData?.stage !== ""
              ? formData?.stage
              : null,
          vertical_type: formData?.vertical_type,
          tags: tagsList?.toString(","),
          module: formData?.module,
          add_to_profile: formData?.add_to_profile,
          is_editable_profile: formData?.is_editable_profile,
          is_compiled_by_sp: formData?.is_compiled_by_sp,
          role_type_id:
            formData.role_type_id == "" ? null : formData.role_type_id,
          input_type: formattedInputType,
          is_demo_type: formData?.is_demo_type,
          is_auto_verified: formData.is_auto_verified,
          add_to_infohub: formData.add_to_infohub,
          list_sequence_number: formData.list_sequence_number || null,
          is_copied: isCopied,
        };

        const result = await apiCallPost(
          URLS.REQUIREMENT_CREATE,
          data,
          true,
          true,
          false
        );
        if (result?.status === 200) {
          setUpdateForm(false);
          setIsCreated(false);
          setTags("");
          setMsg({
            status: true,
            msg: result?.data?.data?.message,
            isSuccess: true,
          });
          setIsCreateRequirementPopup(false);
          const currentTab = tabsData?.filter((item) => item?.selected);
          setResetSearch(!resetSearch);
          await getTableList(currentTab?.[0]?.value, "", {}, 1, perPage);
          document.body.classList.remove("overflow-hidden");
        }
      }
    }
  };

  // Validation on form
  const validateInputType = async (inputType) => {
    const error = JSON.parse(JSON.stringify(inputTypeHasError));
    if (inputType && inputType.length != 0) {
      inputType?.forEach((item, index) => {
        if (
          item.response_type === undefined ||
          item?.data?.label?.trim() === "" ||
          (item.response_type == 1 &&
            (item.data?.["options"] === undefined ||
              item?.data?.options?.[0] === "")) ||
          (item.response_type == 2 &&
            (item.data?.["options"] === undefined ||
              item?.data?.options?.[0] === "")) ||
          (item.response_type == 3 &&
            (item.data?.["options"] === undefined ||
              item?.data?.options?.[0] === ""))
        ) {
          error[index] = true;
        } else {
          error[index] = false;
        }
      });
      setInputTypeHasError(error);
      return error;
    }
  };

  // Update function
  const updateObligation = async () => {
    let formattedInputType;
    if (inputType.length >= 1) {
      formattedInputType = inputType?.map((item) => {
        let newInputObj = {};
        let newobj = {};
        newInputObj.response_type = GET_RESPONSE_TYPES_CODE(item?.input);
        if (!SUBSCRIBER_ID.includes(item?.input)) {
          newobj["label"] = item?.label;
        }
        if (item?.options && !SUBSCRIBER_ID.includes(item?.input)) {
          newobj["options"] = item?.options || "";
        }
        newInputObj["isEditable"] =
          item?.isEditable != "" ? Number(item?.isEditable) : 0;
        newInputObj["AddToProfile"] =
          item?.AddToProfile != "" ? Number(item?.AddToProfile) : 0;
        newInputObj["isDeclare"] =
          item?.isDeclare != "" ? Number(item?.isDeclare) : 0;
        newInputObj.data = newobj;
        newInputObj.obligation_response_id = item?.obligation_response_id || "";

        return newInputObj;
      });
    }
    const previousInputs = JSON.parse(sessionStorage.getItem("InputType"));
    const previousResource = JSON.parse(sessionStorage.getItem("Resource"));
    let currentResource = [];
    let deletedResource = [];
    let newAddedResource = [];

    formData?.resource_link?.map((item) => currentResource.push(item?.value));
    newAddedResource = currentResource?.filter(
      (item) => !previousResource?.includes(item)
    );
    deletedResource = previousResource?.filter(
      (item) => !currentResource?.includes(item)
    );

    let isInputTypeEditied;

    const isObjSame = await areArraysSameExceptKey(inputType, previousInputs, [
      "AddToProfile",
      "isDeclare",
      "isEditable",
    ]);

    if (isObjSame === true) {
      isInputTypeEditied = 0;
    } else {
      isInputTypeEditied = 1;
    }
    const data = {
      obligation_id: formData?.obligation_id,
      title: formData?.title,
      tooltip: formData?.tooltip || "",
      remarks: formData?.remarks || "",
      status: Number(formData?.status),
      resource_link: formData?.resource_link?.map((item) => item?.value),
      stage:
        formData?.module == 1
          ? null
          : formData?.stage !== ""
          ? formData?.stage
          : null,
      vertical_type: formData?.vertical_type,
      tags: tagsList?.toString(","),
      module: formData?.module,
      add_to_profile: formData?.add_to_profile,
      is_editable_profile: formData?.is_editable_profile || 0,
      is_compiled_by_sp: formData?.is_compiled_by_sp,
      role_type_id: formData.role_type_id == "" ? null : formData.role_type_id,
      input_type: formattedInputType,
      is_demo_type: formData?.is_demo_type,
      isInputTypeEditied: isInputTypeEditied,
      deletedResource: deletedResource,
      newAddedResource: newAddedResource,
      is_auto_verified: formData.is_auto_verified,
      add_to_infohub: formData.add_to_infohub,
      list_sequence_number: formData.list_sequence_number || null,
    };

    const result = await apiCallPost(
      URLS.REQUIREMENT_UPDATE,
      data,
      true,
      true,
      false
    );
    if (deletedInputFieldArr?.length >= 1) {
      const data2 = {
        obligation_response_id: deletedInputFieldArr,
        obligation_id: formData?.obligation_id,
      };
      await apiCallPost(URLS.REQUIREMENT_DELETE_INPUT_TYPE, data2, true);
    }

    if (result?.status === 200) {
      setIsCreated(true);
      setMsg({ status: true, msg: result.data.data.message, isSuccess: true });
      setUpdateForm(!updateForm);
      const currentTab = tabsData?.filter((item) => item?.selected);
      setResetSearch(!resetSearch);
      await getTableList(currentTab?.[0]?.value, "", {}, 1, perPage);
      document.body.classList.remove("overflow-hidden");
    }
    setDeletedInputFieldArr([]);
  };

  // Function to compare two arrays of objects ignoring a specific key
  async function areArraysSameExceptKey(array1, array2, keyToIgnore) {
    if (array1.length !== array2.length) {
      return false; // If the arrays have different lengths, they are not the same
    }

    // Helper function to create a modified version of an object without a specific key
    const excludeKey = (obj, keysToExclude) => {
      const newObj = { ...obj };
      keysToExclude.forEach((key) => delete newObj[key]);
      return newObj;
    };

    // Create modified arrays excluding the specific key
    const modifiedArray1 = array1.map((obj) => excludeKey(obj, keyToIgnore));
    const modifiedArray2 = array2.map((obj) => excludeKey(obj, keyToIgnore));

    // Compare modified arrays
    for (let i = 0; i < modifiedArray1.length; i++) {
      if (
        JSON.stringify(modifiedArray1[i]) !== JSON.stringify(modifiedArray2[i])
      ) {
        return false; // If objects are different, arrays are not the same
      }
    }

    return true; // If all objects are the same, arrays are the same
  }

  // Handle key press event for tags input
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      const value = e.target.value;
      if (value) {
        setTagsList([...tagsList, value]);
        setTags("");
        setFormData({ ...formData, ["tags"]: tagsList?.toString() });
      }
    }
  };

  // Handle tag deletion
  const tagDeleteHandler = (tag) => {
    const arr = tagsList.filter((item) => item !== tag);
    setTagsList(arr);
  };

  // Select item from list
  const selectItem = (item) => {
    setFormData(item);
  };

  // Handle closing of popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  // Handle viewing requirement
  const handelViewRequirement = () => {
    document.body.classList.remove("overflow-hidden");
    setViewForm(false);
  };

  // Delete input field from the list
  const deleteInputField = (deleteIndex, item) => {
    let getFilteredData = [];
    inputType?.forEach((X, index) => {
      if (deleteIndex !== index) {
        getFilteredData.push(X);
      }
    });
    setInputType([...getFilteredData]);

    if (item?.obligation_response_id) {
      setDeletedInputFieldArr([
        ...deletedInputFieldArr,
        item?.obligation_response_id,
      ]);
    }
  };

  // Set input type property
  const setInputTypeprop = (data) => {
    setInputType([...data]);
  };

  // Open filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  const controlTypeStatus = (data) => {
    let status = false;
    data.forEach((item) => {
      if (SUBSCRIBER_ID.includes(item.input)) {
        status = true;
      }
    });
    return status;
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="font-bold text-xl leading-30p text-colorLightBlack mb-1">
        Manage Requirement
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div>
            <span className="font-bold block text-base text-colorLightBlack ">
              Requirements List
            </span>
            <span className="block text-sn text-colorGrey">
              Manage and edit Requirements created by you.
            </span>
          </div>
          <div className="flex flex-wrap items-start justify-between md:flex-row relative w-full md:w-auto gap-1">
            <div className="md:w-[160px] order-1">
              <SubmitBtn
                type="button"
                className={`button-outline button-small ${
                  !getPermission?.can_edit && "disable"
                }`}
                name="Create Requirement"
                onClickFunc={handelCreateRequirementPopup}
              />
            </div>

            <div className="w-full md:w-auto order-3 md:order-2">
              <SearchField
                label="Search here... "
                className="input-h-36"
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                resetSearch={resetSearch}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
              />
            </div>
            <div
              onClick={() => openFilterPopup()}
              className="rounded-[4px] border border-colorDarkGrey/20 flex justify-between items-center px-8p text-sm cursor-pointer h-36p order-2 md:order-3"
            >
              <FilterIcon />
              {filterCount > 0 && (
                <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                  {filterCount}
                </span>
              )}
            </div>
            {filterPopup && (
              <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
            )}
          </div>
        </div>

        {/*----------start tab-------------*/}
        <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar">
          <div className="mb-1 tabs flex flex-auto gap-1 items-center relative shrink-0">
            {tabsData &&
              tabsData?.map((tab) => {
                return (
                  <button
                    key={tab.value}
                    id={tab.value ? tab.value : ""}
                    onClick={() => changeTab(tab.value)}
                    className={`${
                      tab.selected == true
                        ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                        : "font-normal"
                    } 
                    tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                  >
                    {tab.label}
                  </button>
                );
              })}
          </div>
        </div>

        <div id="panels" className="w-full">
          <RequirementTable
            listing={listing}
            setTableHead={setTableHead}
            setTableBody={setTableBody}
            tableHead={tableHead}
            tableBody={tableBody}
            selectItem={selectItem}
            setUpdateForm={setUpdateForm}
            setTagsList={setTagsList}
            setInputType={setInputType}
            handelViewRequirement={handelViewRequirement}
            setViewForm={setViewForm}
            setShowLinkRequirement={setShowLinkRequirement}
            setIsCopied={setIsCopied}
            setIsCreated={setIsCreated}
            paginationPerPage={perPage}
            totalPages={totalPages}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
          />
        </div>

        {/*----------end tab -------------*/}

        {isCreateRequirementPopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateRequirementPopup && (
          <CreateRequirement
            setChildToParentValue={setChildToParentValue}
            onChangeHandler={onChangeHandler}
            formData={formData}
            submitObligation={submitObligation}
            handleKeyPress={handleKeyPress}
            tagDeleteHandler={tagDeleteHandler}
            setTags={setTags}
            tags={tags}
            tagsList={tagsList}
            inputType={inputType}
            setInputType={setInputTypeprop}
            handleClosePopup={handleClosePopup}
            meta={meta}
            setFormData={setFormData}
            inputTypeHasError={inputTypeHasError}
            setInputTypeHasError={setInputTypeHasError}
            controlTypeStatus={controlTypeStatus}
          />
        )}

        {updateForm && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {updateForm && (
          <UpdateRequirement
            setChildToParentValue={setChildToParentValue}
            onChangeHandler={onChangeHandler}
            formData={formData}
            updateObligation={isCopied ? submitObligation : updateObligation}
            handleKeyPress={handleKeyPress}
            tagDeleteHandler={tagDeleteHandler}
            setTags={setTags}
            tags={tags}
            tagsList={tagsList}
            inputType={inputType}
            setInputType={setInputType}
            setUpdateForm={setUpdateForm}
            setFormData={setFormData}
            setTagsList={setTagsList}
            meta={meta}
            deleteInputField={deleteInputField}
            isCopied={isCopied}
            controlTypeStatus={controlTypeStatus}
            setDeletedInputFieldArr={setDeletedInputFieldArr}
          />
        )}

        {viewForm == true && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {viewForm == true && (
          <ViewRequirement
            formData={formData}
            handelViewRequirement={handelViewRequirement}
            meta={meta}
          />
        )}
      </div>

      {showLinkRequirement && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {showLinkRequirement && (
        <LinkRequirementPopup
          setShowLinkRequirement={setShowLinkRequirement}
          formData={formData}
          meta={meta}
          setmsg={setMsg}
          getList={getList}
        />
      )}

      {msg?.status && (
        <CommonPopup
          title={
            isCreated
              ? "Requirement Updated"
              : isCopied
              ? "Requirement Copied"
              : "Requirement Created"
          }
          setShowInfo={() => setMsg({ ...msg, ["status"]: false })}
          descriptionClass="justify-center flex text-center"
          submitBtn={true}
        >
          <div className="w-full">
            <div className="text-center mb-1">
              <img
                className="w-[80px] md:w-[120px]"
                src="/img/check-mark-verified.gif"
                alt=""
              />
            </div>
            <div>{msg?.msg} </div>
          </div>
        </CommonPopup>
      )}
      {filterPopup ? (
        <FilterPopup
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
        />
      ) : (
        ""
      )}
    </div>
  );
};

export default ManageRequirement;
