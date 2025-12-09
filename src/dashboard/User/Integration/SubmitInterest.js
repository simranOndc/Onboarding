import moment from "moment";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, createSearchParams, useNavigate } from "react-router-dom";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import StepBar from "../../../common/StepBar";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import ArrowRightAngle from "../../../common/icons/ArrowRightAngle";
import CloseIcon from "../../../common/icons/CloseIcon";
import DeleteIconOutline from "../../../common/icons/DeleteIconOutline";
import DropDownIcon from "../../../common/icons/DropDownIcon";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import MoreIcon from "../../../common/icons/MoreIcon";
import ToggleSidebar from "../../../common/showHide";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { onBoardingStatus } from "../../../redux/misc";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import AddConfigurationForm from "./AddConfigurationForm";
import LeftPanel from "./LeftPanel";
import { EditPopUpOpen, SubmitInterestDropDown, TableWrapper } from "./styled";

const SubmitInterest = () => {
  const dispatch = useDispatch();

  // Dispatching an action to reset onboarding status on component mount
  useLayoutEffect(() => {
    dispatch(onBoardingStatus(""));
  }, []);

  let initialState = {
    role_id: "",
    category_id: "",
    transaction_type_id: "",
    api_version_id: "",
  };
  const [error, setError] = useState(false);
  const [roleData, setRoleData] = useState();
  const [categoryData, setCategoryData] = useState();
  const [transactionData, setTransactionData] = useState();
  const [apiVersionData, setApiVersionData] = useState();
  const [createDetails, setCreateDetails] = useState(initialState);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [editData, setEditData] = useState();
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [showMsg, setShowMsg] = useState("");
  const [titleToast, setTitleToast] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [coorXBtn, setCoorXBtn] = useState();
  const [coorYBtn, setCoorYBtn] = useState();
  const [isEditRoleShow, setIsEditRoleShow] = useState(false);
  const [tableHeaders, setTableHeaders] = useState([]);
  const [deleteRoles, setDeleteRoles] = useState(false);
  const [submitInterestBtn, setSubmitInterestBtn] = useState({});
  const [isLoader, setIsLoader] = useState(false);
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState("");
  const [showAddConfig, setShowAddConfig] = useState(false);
  const navigate = useNavigate();

  // Access permissions and user status from context
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-interest"]?.[
      "submit-interest"
    ];
  const isSuspended = useContext(PermissionContext)?.meData?.isSuspended;
  const isAdd = +accessPermissions === 1 ? false : true;

  // useEffect hook to fetch dropdown data and reset form
  useEffect(() => {
    getDropDownData();
    setEditData({
      ...editData,
      role_id: "",
      category_id: "",
      transaction_type_id: "",
      api_version_id: "",
    });
  }, [createDetails]);

  // Function to fetch dropdown data from API
  const getDropDownData = async () => {
    const details = isEditRoleShow ? editData : createDetails;
    const payload = {
      role_id: details.role_id.value ? details.role_id.value : null,
      category_id: details.category_id.value ? details.category_id.value : null,
      transaction_type_id: details.transaction_type_id.value
        ? details.transaction_type_id.value
        : null,
      api_version_id: details.api_version_id.value
        ? details.api_version_id.value
        : null,
    };

    // Loader state while fetching data
    if (
      !details?.api_version_id?.value &&
      (details?.role_id?.value ||
        details?.category_id?.value ||
        details?.transaction_type_id?.value)
    ) {
      setIsLoader(true);
    }

    // API call to fetch dropdown data
    const data = await apiCallPost(
      URLS.POST_DROPDOWN_SUBMIT_INTEREST,
      payload,
      true,
      false
    );
    // Handling API response
    if (data.data.status === "success") {
      const roleValue = await getRoleValue(data?.data?.data["roles"]);
      setRoleData(roleValue);
      const categoryValue = await getCategoryValue(
        data?.data?.data["categories"]
      );
      setCategoryData(
        createDetails.role_id === "" && !isEditRoleShow ? [] : categoryValue
      );
      const transactionValue = await getTransactionValue(
        data?.data?.data["transaction_types"]
      );
      setTransactionData(
        createDetails.role_id === "" && !isEditRoleShow ? [] : transactionValue
      );

      const apiVersionValue = await getApiVersionValue(
        data?.data?.data["api_versions"]
      );
      setApiVersionData(
        createDetails.role_id === "" && !isEditRoleShow ? [] : apiVersionValue
      );
      setIsLoader(false);
    } else {
      setIsLoader(false);
    }
  };

  // Function to format role data for dropdown
  const getRoleValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return {
          label: data.role_name,
          value: data.role_id,
        };
      });
      return options;
    }
  };

  // Function to format category data for dropdown
  const getCategoryValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return { label: data.name, value: data.category_id };
      });
      return options;
    }
  };

  // Function to format transaction type data for dropdown
  const getTransactionValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return { label: data.name, value: data.transaction_type_id };
      });
      return options;
    }
  };

  // Function to format API version data for dropdown
  const getApiVersionValue = (value) => {
    if (value) {
      const options = value?.map((data) => {
        return {
          label: data.version,
          value: data.api_version_id,
        };
      });
      return options;
    }
  };

  // Function to check for form errors
  const checkError = () => {
    let isValid;
    if (
      !createDetails?.api_version_id ||
      !createDetails?.category_id ||
      !createDetails?.role_id ||
      !createDetails?.transaction_type_id
    ) {
      isValid = true;
    } else {
      isValid = false;
    }
    return isValid;
  };

  // Function to handle form submission
  const onSubmit = async () => {
    if (!checkError()) {
      const payload = {
        role_id: createDetails.role_id.value,
        category_id: createDetails.category_id.value,
        transaction_type_id: createDetails.transaction_type_id.value,
        api_version_id: createDetails.api_version_id.value,
      };

      const data = await apiCallPost(URLS.POST_SUBMIT_INTEREST, payload, true);
      if (data?.status === 200 && data?.data?.data) {
        setCreateDetails(initialState);
        setIsSuccess(true);
        setTitleToast("Added successfully!");
        setShowMsg(data?.data?.data?.message);
        setError(false);
        getSubmitInterestList();
      } else {
        setCreateDetails(initialState);
        getDropDownData();
      }
    } else {
      setError(true);
    }
  };

  // Function to handle "Proceed" button click in table
  const openSubmitInterest = (e, data) => {
    let cursorLeftX = window.innerWidth - e?.clientX;
    let cursorTopY = e?.clientY;
    setCoorYBtn(cursorTopY);
    setCoorXBtn(cursorLeftX);
    document.body.classList.toggle("overflow-hidden");

    if (data?.index === submitInterestBtn?.index) {
      setSubmitInterestBtn({
        ...submitInterestBtn,
        ["status"]: !submitInterestBtn?.status,
      });
    } else {
      setSubmitInterestBtn(data);
    }
  };

  const redirectPath = () => {
    const description =
      "You are being redirected to manage user, you may continue with interest submission after you have successfully mapped users for this interest.";

    ToastMessages(description, false, "Confirmation", "Cancel", "Proceed").then(
      (__redirect) => {
        if (__redirect === true) {
          navigate({
            pathname: "/manage-user/",
            search: createSearchParams({
              // tab: "Map/ Un-Map User",
              tab: "Add+User",
            }).toString(),
          });
        } else {
          setSubmitInterestBtn({
            ...submitInterestBtn,
            ["status"]: !submitInterestBtn?.status,
          });
        }
      }
    );
  };

  useEffect(() => {
    if (tableHeaders) {
      const column = [];

      if (tableHeaders[0]?.key !== "#") {
        tableHeaders.unshift({ title: "#", key: "#" });
      }

      tableHeaders?.forEach((item) => {
        let obj = {
          name: item.title,
          cell: (data, index) => {
            if (item.title == "Integration Status") {
              return (
                <div className={getStagingColor(data[item.key])}>
                  {data[item.key]}
                </div>
              );
            } else if (item.key == "#") {
              return <span>{index + 1}</span>;
            } else {
              return data[item.key];
            }
          },
          sortable: item.title != "#" ? true : false,
          selector: (data) => {
            return data[item.key];
          },
        };
        column.push(obj);
      });

      column.push({
        name: "Actions",
        selector: (item, index) => (
          <>
            {item?.onboarding_stage >= 1 && (
              <span className="relative">
                <Link
                  to="/integration-create-plan"
                  className="block py-[6px] px-12p text-sm font-normal  text-colorDarkGrey rounded-[4px] cursor-pointer"
                >
                  Proceed
                  <DropDownIcon
                    className="mt-[-5px] mb-[-5px] ml-[4px] mr-[-5px] rotate-[-90deg]"
                    color="#00AEEF"
                  />
                </Link>
              </span>
            )}
            {item?.onboarding_stage === 0 && (
              <span className="relative actionBtnWrap">
                {submitInterestBtn?.status && (
                  <span
                    onClick={() => {
                      setSubmitInterestBtn({
                        ...submitInterestBtn,
                        ["status"]: false,
                      });
                      document.body.classList.remove("overflow-hidden");
                    }}
                    className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[90]"
                  ></span>
                )}
                <span
                  className="block py-[5px] px-10p text-sm font-bold border-colorDarkBlue text-colorDarkBlue border-[1.5px] rounded-[4px] cursor-pointer"
                  onClick={(e) =>
                    openSubmitInterest(e, { index: index, status: true })
                  }
                >
                  Proceed
                  <DropDownIcon
                    className={`mt-[-5px] mb-[-5px] ml-[4px] mr-[-5px] ${
                      submitInterestBtn?.index === index &&
                      submitInterestBtn?.status
                        ? "rotate-[0]"
                        : "rotate-[-90deg]"
                    }`}
                    color="#00AEEF"
                  />
                </span>

                {submitInterestBtn?.index === index &&
                  submitInterestBtn?.status && (
                    <SubmitInterestDropDown
                      innerWidth={window.innerWidth}
                      coorXBtn={coorXBtn}
                      coorYBtn={coorYBtn}
                      className="rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[110%] whitespace-nowrap z-[99] w-[230px] right-0"
                    >
                      <span
                        onClick={redirectPath}
                        className="flex justify-between p-10p text-sm font-normal text-colorGrey rounded-[12px] cursor-pointer hover:bg-bgDarkBlue/[0.06]"
                      >
                        Manage User{" "}
                        <ArrowRightAngle className="ml-[5px]" color="#00AEEF" />
                      </span>
                      <span className="flex justify-between p-10p text-sm font-normal text-colorGrey rounded-[12px] cursor-pointer hover:bg-bgDarkBlue/[0.06]">
                        <span
                          onClick={() =>
                            navigate({
                              pathname: "/service-provider/",
                              search: createSearchParams({
                                tab: "Map/ Un-Map Service Provider",
                              }).toString(),
                            })
                          }
                        >
                          {" "}
                          Manage Service Provider
                          <ArrowRightAngle
                            className="ml-[5px]"
                            color="#00AEEF"
                          />
                        </span>
                      </span>
                    </SubmitInterestDropDown>
                  )}
              </span>
            )}
            <span
              className="cursor-pointer ml-4p"
              onClick={(e) => handleMoreItem(e, item)}
            >
              <MoreIcon />
            </span>
          </>
        ),
      });
      setTableHead(column);
    }
  }, [isMoreItem, tableHeaders, submitInterestBtn, isEditRoleShow, editData]);

  useEffect(() => {
    getSubmitInterestList();
  }, []);

  const getSubmitInterestList = async (page = 1, perPage = 10) => {
    let payload = { is_journey_page: 1, page_number: page, page_size: perPage };
    const res = await apiCallPost(URLS.GET_SUBMIT_INTEREST_LIST, payload, true);
    if (res?.status === 200 && res?.data?.data) {
      let tableHeads = res?.data?.data?.header;
      let tableList = res?.data?.data?.list;
      setTotalPages(res?.data?.data?.totalRecords);

      if (tableList) {
        setTableBody(
          tableList?.map((data) => {
            if (data.created_at) {
              return {
                ...data,
                created_at: moment(data.created_at).format("DD/MM/YYYY"),
              };
            }
            return data;
          })
        );
      }
      setTableHeaders(tableHeads);
    }
  };

  const handleMoreItem = (e, data) => {
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
    const _editData = {
      ...data,
      role_id: {
        label: data.role_name,
        value: data.role_id,
      },
      category_id: {
        label: data.category_name,
        value: data.category_id,
      },
      transaction_type_id: {
        label: data.transaction_type_name,
        value: data.transaction_type_id,
      },
      api_version_id: {
        label: data.api_version_name,
        value: data.api_version_id,
      },
    };
    setEditData(_editData);
  };

  const deleteSubmitInterest = async (id) => {
    setDeleteRoles(false);
    const payload = {
      organisation_interest_id: id.organisation_interest_id,
    };

    const data = await apiCallPost(
      URLS.POST_SUBMIT_INTEREST_DELETE,
      payload,
      true
    );
    if (data?.status === 200 && data?.data?.data) {
      handleDeleteRoles();
      setIsSuccess(true);
      setTitleToast("Removed successfully!");
      setShowMsg(data?.data?.data?.message);
      getSubmitInterestList();
    }
  };

  const editSubmitInterest = async () => {
    const payload = {
      role_id: editData?.role_id?.value,
      category_id: editData?.category_id?.value,
      transaction_type_id: editData?.transaction_type_id?.value,
      api_version_id: editData?.api_version_id?.value,
      organisation_interest_id: editData?.organisation_interest_id,
    };

    const data = await apiCallPost(
      URLS.POST_SUBMIT_INTEREST_UPDATE,
      payload,
      true
    );
    if (data?.status === 200 && data?.data?.data) {
      handleEditRole();
      handleClosePopup();
      setCreateDetails(initialState);
      setIsEditRoleShow(false);
      setIsSuccess(true);
      setTitleToast("Updated successfully!");
      setShowMsg(data?.data?.data?.message);
      setError(false);
      getSubmitInterestList();
    } else {
      setIsEditRoleShow(false);
      setCreateDetails(initialState);
      getDropDownData();
    }
  };

  const handleClosePopup = () => {
    setCreateDetails(initialState);
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setDeleteRoles(false);
  };

  const setChildToParentValue = (value) => {
    setIsEditRoleShow(value);
  };

  const handleEditRole = () => {
    setIsEditRoleShow(!isEditRoleShow);
    setIsMoreItem(false);
    if (!isEditRoleShow) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handleDeleteRoles = () => {
    setDeleteRoles(!deleteRoles);
    setIsMoreItem(false);
    if (!deleteRoles) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handleChange = (selectedOption, field) => {
    let temp = { ...editData, [field]: selectedOption };
    if (field === "role_id") {
      temp.category_id = "";
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "category_id") {
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "transaction_type_id") {
      temp.api_version_id = "";
    }
    setEditData(temp);
  };

  const editRolePopUp = () => {
    return (
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
        <div className="shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap transform-none w-[350px] m-auto flex fixed right-0 h-screen">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
              <div className="font-bold text-xl text-color[#252C32]">
                Edit configuration
              </div>
              <div className="cursor-pointer" onClick={handleClosePopup}>
                <CloseIcon />
              </div>
            </div>
            <div className="px-24p">
              <DropdownInput
                title="Role"
                name="role"
                placeholder="Role"
                value={editData?.role_id}
                options={roleData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "role_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Role."
              />

              <DropdownInput
                title="Domain"
                name="category"
                placeholder="Domain"
                value={editData?.category_id}
                options={categoryData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "category_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Domain."
              />

              <DropdownInput
                title="Transaction Type"
                name="transaction_type"
                placeholder="Transaction type"
                value={editData?.transaction_type_id}
                options={transactionData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "transaction_type_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for Transaction Type."
              />
              <DropdownInput
                title="API Version"
                name="api_version"
                placeholder="API Version"
                value={editData?.api_version_id}
                options={apiVersionData}
                className="employeeDropdown"
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "api_version_id")
                }
                validationType="dropDown"
                error={error}
                errorMessage="Please select a value for API Version."
              />
            </div>
            <div className="p-24p pt-0">
              <SubmitBtn
                type="submit"
                onClickFunc={editSubmitInterest}
                name="Save"
                className="mb-1"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const deleteRolePopUp = () => {
    return (
      <div
        className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[999] flex"
        style={{ background: "rgba(0, 0, 0, 0.5)" }}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[534px] m-auto flex items-center max-h-[92%] min-w-">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
              <div className="font-bold text-xl text-color[#252C32]">
                Delete Role
              </div>
              <div className="cursor-pointer" onClick={handleClosePopup}>
                {" "}
                <CloseIcon />{" "}
              </div>
            </div>
            <div className="px-2 whitespace-break-spaces overflow-y-auto relative text-base text-center">
              {`Are you sure you want to delete this “ Configuration "?`}
            </div>
            <div className="p-24p grid grid-cols-2 gap-24p">
              <SubmitBtn
                type="submit"
                name="No"
                className="button-outline"
                onClickFunc={handleClosePopup}
              />
              <SubmitBtn
                type="submit"
                onClickFunc={() => deleteSubmitInterest(editData)}
                name="Yes, Delete"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getSubmitInterestList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getSubmitInterestList(pageNum, perPage);
  };

  const listBusinessInterest = () => {
    return (
      <div className="right-sidebar">
        <div className={`${isSuspended && "disable"}`}>
          <AddConfigurationForm
            error={error}
            roleData={roleData}
            categoryData={categoryData}
            transactionData={transactionData}
            apiVersionData={apiVersionData}
            createDetails={createDetails}
            setCreateDetails={setCreateDetails}
            onSubmit={onSubmit}
            isLoader={isLoader}
            setShowAddConfig={setShowAddConfig}
            showAddConfig={showAddConfig}
          />
        </div>
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
          <div className="font-bold text-colorLightBlack text-base">
            View configuration
          </div>
          <p className=" text-sm text-colorGrey font-normal mb-24p lg:flex justify-between">
            {`You can view status of your added configuration(s) and proceed with integration journey.`}
          </p>

          <div
            className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
              tableBody?.length > 0 ? "border" : ""
            } `}
          >
            {tableBody?.length > 0 ? (
              <TableWrapper>
                <TableCrud
                  tHead={tableHead}
                  tBody={tableBody}
                  className="viewIntrestList"
                  pagination={true}
                  paginationServer
                  paginationPerPage={perPage}
                  totalPages={totalPages}
                  onChangeRowsPerPage={handlePerRowsChange}
                  onChangePage={handlePageChange}
                />
              </TableWrapper>
            ) : (
              <div>
                <div className="text-center py-[60px] text-colorDarkGrey text-sm">
                  <div className="text-colorLightBlack text-md font-bold">
                    No integration entries !
                  </div>
                </div>

                <div className="pt-10p pb-12p text-sm font-bold text-colorLightBlack">
                  Please ensure the following:
                </div>
                <ul className="pl-1 list-disc grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[6px] sm:gap-1 xl:gap-2 text-sm text-colorGrey">
                  <li>Profile completeness is 100%</li>
                  <li>Role is added within profile</li>
                  <li>Role specific information is complete</li>
                  <li>Add configuration using left pane</li>
                </ul>
              </div>
            )}

            {isMoreItem && !isAdd && (
              <>
                <span
                  onClick={() => {
                    setIsMoreItem(!isMoreItem);
                    document.body.classList.remove("overflow-hidden");
                  }}
                  className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                ></span>

                <EditPopUpOpen
                  innerWidth={window.innerWidth}
                  coorX={coorX}
                  coorY={coorY}
                  className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
                >
                  {editData?.actions?.can_edit && (
                    <div className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0">
                      <div onClick={handleEditRole}>
                        <span className="mr-8p">
                          <EditIconGrey />
                        </span>{" "}
                        Edit
                      </div>
                    </div>
                  )}
                  {editData?.actions?.can_edit_user && (
                    <Link
                      to="/manage-user/"
                      className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                    >
                      <div>
                        <span className="mr-8p">
                          <EditIconGrey />
                        </span>{" "}
                        Edit User
                      </div>
                    </Link>
                  )}
                  {editData?.actions?.can_edit_service_provider && (
                    <Link
                      to="/service-provider/"
                      className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                    >
                      <div>
                        <span className="mr-8p">
                          <EditIconGrey />
                        </span>{" "}
                        Edit Service Provider
                      </div>
                    </Link>
                  )}
                  {editData?.actions?.can_delete && (
                    <div
                      className="px-12p py-14p flex items-center font-normal cursor-pointer"
                      onClick={handleDeleteRoles}
                    >
                      <span className="mr-8p">
                        <DeleteIconOutline />
                      </span>{" "}
                      Delete
                    </div>
                  )}
                </EditPopUpOpen>
              </>
            )}
            {isEditRoleShow && (
              <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
            )}
            {deleteRoles && (
              <span className="w-full h-full fixed top-0 left-0 z-[13]  bg-black/60"></span>
            )}
            {isEditRoleShow && editRolePopUp()}
            {deleteRoles && deleteRolePopUp()}
          </div>
        </div>
      </div>
    );
  };

  return isSuspended ? (
    <div className="text-center flex justify-center items-center flex-wrap h-[75vh] py-[60px text-sm">
      <div className="text-[#000] text-md font-bold">
        You do not have permission to access this page at the moment. For any
        assistance, please navigate to Help & Support and reach out to us.
      </div>
    </div>
  ) : (
    <>
      <ToggleSidebar />
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container">
          <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1">
            <div className="font-bold text-xl text-colorLightBlack">
              Start Integration
              {/* Manage Integration Journey */}
            </div>
            <div className="overflow-x-auto overflow-y-hidden hide-scrollbar">
              <StepBar
                previousStep1={false}
                currentStep1={true}
                previousStep2={false}
                currentStep2={false}
                previousStep3={false}
                currentStep3={false}
                previousStep4={false}
                currentStep4={false}
              />
            </div>
          </div>

          <div className="lg:flex lg:items-start mt-1">
            <div className="left-sidebar md:w-full lg:w-[342px]">
              <LeftPanel />
            </div>
            {listBusinessInterest()}
          </div>
        </div>
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading={titleToast}
          time={10000}
        />
      )}
    </>
  );
};

export default SubmitInterest;
