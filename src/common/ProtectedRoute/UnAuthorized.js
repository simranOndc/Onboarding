import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UnAuthorized({ isAdmin, access_token }) {
  const navigate = useNavigate();
  useEffect(() => {
    const url = !access_token ? "/login" : isAdmin ? "/admin" : "/";
    navigate(url);
  }, []);
  return <div></div>;
}
