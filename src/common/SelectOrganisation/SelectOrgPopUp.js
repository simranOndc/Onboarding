import React, { useContext, useEffect, useState } from "react";
import CommonPopup from "../popup";
import { useDispatch, useSelector } from "react-redux";
import SubmitBtn from "../submitBtn";
import RadioboxInput from "../FormsFields/RadioboxInput/RadioboxInput";
import {
  selectedOrgName,
  selectOrg,
} from "../../redux/selectOrganisation/selectOrganisationSlice";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import { isApiSuccess, isEmpty } from "../../utils/common";
import { kycVerified } from "../../redux/kyc/kycSlice";
import { login } from "../../redux/login/loginSlice";
import { user } from "../../redux/userDetails/userSlice";
import moment from "moment";
import { setCookie } from "../CookieUtil";
import { useLocation, useNavigate } from "react-router-dom";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";

const SelectOrgPopUp = ({ userId }) => {
  const location = useLocation();
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const isSelectOrgOpen = useSelector(
    (state) => state?.selectOrganisationSlice?.isSelectOrg
  );

  const options = useSelector(
    (state) => state?.selectOrganisationSlice?.selectedOrgName
  );

  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const accessMeData = useContext(PermissionContext);

  const [orgList, setOrgList] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/select-organisation" && !userId) {
      navigate("/login");
      return;
    }
    selectOrganisation();
  }, [isSelectOrgOpen, userId, userData?.user_id]);

  const selectOrganisation = async () => {
    const data = await apiCallPost(
      URLS.SELECT_ORGANISATION_META,
      { user_id: userId || userData?.user_id },
      true
    );
    if (isApiSuccess(data)) {
      setOrgList(data?.data?.data || []);
    }
  };

  const handleSubmit = async () => {
    if (!options) return;
    const payload = {
      user_id: userId || userData?.user_id,
      organisation_id: options,
    };

    const data = await apiCallPost(
      URLS.SELECT_ORGANISATION_SWITCH,
      payload,
      true
    );
    const response = data?.data?.data;
    if (isApiSuccess(data)) {
      dispatch(selectOrg(false));
      dispatch(kycVerified(response?.user?.is_kyc_verified));
      dispatch(login());
      dispatch(
        user({
          ...response?.user,
          ["requires_organization_selection"]:
            response?.requires_organization_selection,
        })
      );
      setCookie("token", response?.token, +response?.token_valid_hours);
      setCookie(
        "token_expire",
        moment().add(+response?.token_valid_hours, "hours"),
        +response?.token_valid_hours
      );
      setCookie(
        "uv_desk_token",
        response?.uv_desk_token,
        +response?.token_valid_hours
      );
      accessMeData.getPermissions();
      localStorage.setItem("reload_tabs", "true");
      setTimeout(() => {
        localStorage.removeItem("reload_tabs");
      }, 1000);
      navigate(response?.redirect_to || "/home");
    }
  };

  const closePopup = () => {
    dispatch(selectOrg(!isSelectOrgOpen));
    if (!isLogin) {
      navigate("/login");
    }
  };

  return (
    <CommonPopup
      title="Select Organisation"
      className="!max-w-[90%] !w-[410px] mx-auto "
      descriptionClass="max-h-[40vh] px-24p pt-4p pb-[24px] relative overflow-x-hidden overflow-y-auto flex-auto"
      setShowInfo={closePopup}
    >
      {orgList?.map((item) => {
        return (
          <div
            key={item?.id}
            className={`mb-[12px] p-[17px_19px] rounded-[6px] border rounded-[6px] ${
              options == item?.value && !isEmpty(orgList)
                ? "border-[#00AEEF] text-[#00AEEF] bg-[#00AEEF]/10"
                : "bg-white border-colorGrey/20"
            }`}
          >
            <RadioboxInput
              name="org"
              value={item?.value}
              label={item?.label}
              id={item?.value}
              checked={options === item?.value}
              onChange={() => dispatch(selectedOrgName(item?.value))}
            />
          </div>
        );
      })}
      <div className="w-full">
        <SubmitBtn
          type="button"
          name="Select"
          onClickFunc={handleSubmit}
          className={`w-full ${!options || isEmpty(orgList) ? "disable" : ""}`}
        />
      </div>
    </CommonPopup>
  );
};

export default SelectOrgPopUp;
