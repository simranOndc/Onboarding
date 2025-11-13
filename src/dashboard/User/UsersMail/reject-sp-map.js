import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useNavigate } from "react-router-dom";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const Reject = () => {
  const [userMsg, setUserMsg] = useState("");
  const navigate = useNavigate();

  const logoutFunc = async () => {
    navigate("/login");
  };
  let { id } = useParams();
  const callAPI = async () => {
    const response = await apiCallPost(URLS.REJECT_SP_MAP, { resentcode: id });
    if (response?.data?.status === "success") {
      setUserMsg(response?.data?.data?.message);
    } else {
      logoutFunc();
    }
  };
  useEffect(() => {
    callAPI();
  }, []);
  return (
    <div className="text-center mt-[100px] text-[36px] font-bold text-[#e12e2e]">
      {userMsg}
    </div>
  );
};

export default Reject;
