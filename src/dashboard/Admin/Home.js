import React from "react";
import { useSelector } from "react-redux";
import SignUp from "../../common/signUp";
import AdminHome from "./Home/index";

const Home = () => {
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  return <>{isLogin ? <AdminHome /> : <SignUp />}</>;
};

export default Home;
