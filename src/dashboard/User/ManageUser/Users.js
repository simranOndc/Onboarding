import React, { useContext, useState } from "react";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import AddUsers from "./AddUsers";
import UserList from "./UserList";

const initialAddData = {
  first_name: "",
  last_name: "",
  email: "",
  mobile: "",
  is_representative_user: false,
};

const Users = () => {
  const [addInputsData, setAddInputsData] = useState(initialAddData);
  const [userTableData, setUserTableData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.addUser;
  const isAddUser = +accessPermissions === 1 ? false : true;
  // useEffect(() => {
  // getData();
  // }, []);

  const addUser = async (data) => {
    const payload = {
      ...data,
      is_representative_user: data.is_representative_user ? 1 : 0,
    };
    const res = await apiCallPost(URLS.POST_MANAGE_ADD_USER, payload, true);
    if (res?.data?.status === "success") {
      getData();
      setAddInputsData(initialAddData);
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
    }
  };

  const getData = async () => {
    const res = await apiCallPost(URLS.GET_ORGANISATION_USER, {}, true);
    if (res?.data?.data) {
      setUserTableData(res?.data?.data);
    }
  };

  return (
    <>
      {!isAddUser ? (
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-24p">
          <AddUsers
            addUser={addUser}
            addInputsData={addInputsData}
            setAddInputsData={setAddInputsData}
          />
        </div>
      ) : null}
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
        <UserList userTableData={userTableData} getData={getData} />
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading="Added successfully"
        />
      )}
    </>
  );
};

export default Users;
