import React, { useEffect } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import MyFallbackComponent from "./MyFallbackComponent";
import BouncyLoader from "./common/BouncyLoader";
import Footer from "./common/layout/footer";
import AdminNav from "./common/layout/header/admin/AdminNav";
import Navigation from "./common/layout/header/user";
import { actionCenterReduxData } from "./redux/actionCenter/actionCenterSlice";
import RoutesComponent from "./routes/RoutesComponent";
import "./styles/globals.css";
import {
  NP_SERVER_SHUTDOWN_MSG,
  PORTAL_SERVER_SHUTDOWN_MSG,
  SERVICE_SHUTDOWN_ALERT,
  refreshTokenBeforeExpire,
} from "./utils/common";
import { kycVerified } from "./redux/kyc/kycSlice";

function App() {
  // const [render, setRender] = useState(true);
  const location = useLocation();
  const isLoader = useSelector((state) => state?.misc?.isLoader);
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const isKyc = useSelector((state) => state?.kycSlice?.isKyc);
  const dispatch = useDispatch();
  const serverInfo = process.env.REACT_APP_BOTH_SERVER_DOWN_INFO;
  const serverInfo_NP = process.env.REACT_APP_NP_SERVER_DOWN_INFO;

  // useEffect(() => {
  //   if (window.self !== window.top) {
  //     setRender(false);
  //     window.top.location = window.self.location.href;
  //   }
  // }, []);

  useEffect(() => {
    if (location.pathname.includes("/admin")) {
      document.body.classList.add("admin-screen");
      document.body.classList.remove("np-screen");
    } else {
      document.body.classList.add("np-screen");
      document.body.classList.remove("admin-screen");
    }
  }, [location.pathname]);

  useEffect(() => {
    refreshTokenBeforeExpire();
    // if (location?.pathname === "/") {
    //   document.body.classList.add("user-home");
    //   navigate("/home");
    // } else {
    //   document.body.classList.remove("user-home");
    // }
    if (location.pathname != "/home" && !isKyc) {
      dispatch(kycVerified(true));
    }
  }, [location?.pathname]);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "reload_tabs" && event.newValue === "true") {
        window.location.reload();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Reset action center redux
  const resetRedux = () => {
    dispatch(actionCenterReduxData({ payload: [] }));
  };

  // Reset action center redux when it refresh or close the window
  const handleBeforeUnload = () => {
    return resetRedux(); // Some browsers require this to be returned
  };

  // Capture events of beforeunload
  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  if (serverInfo == "YES" && PORTAL_SERVER_SHUTDOWN_MSG) {
    return (
      <div className="h-[90vh] flex flex-wrap justify-center items-center">
        <div>
          <div className="font-bold text-colorLightBlack text-[28px]">
            {PORTAL_SERVER_SHUTDOWN_MSG}
          </div>
          <div>
            Maintenance activity has been scheduled on the portal between 8:00
            PM to 11:59 PM on 15 July 2024. Inconvenience caused is regretted.
          </div>
        </div>
      </div>
    );
  }

  if (
    serverInfo_NP === "YES" &&
    NP_SERVER_SHUTDOWN_MSG &&
    userData?.is_admin === false
  ) {
    return (
      <div className="h-[90vh] flex flex-wrap justify-center items-center">
        <div>
          <div className="font-bold text-colorLightBlack text-[28px]">
            {PORTAL_SERVER_SHUTDOWN_MSG || NP_SERVER_SHUTDOWN_MSG}
          </div>
          <div>We are upgrading and will be back shortly</div>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary
      FallbackComponent={MyFallbackComponent}
      onReset={() => {
        // reset the state of your app here
      }}
    >
      {/* {render ? ( */}
      <>
        {isLoader && <BouncyLoader fullpage={true} />}
        {isLogin && location?.pathname !== "/" && <Navigation />}
        {userData?.is_admin && <AdminNav />}
        {(serverInfo === "YES" || serverInfo_NP === "YES") &&
          SERVICE_SHUTDOWN_ALERT && (
            <div className="marquee relative z-[99]">
              <span className="text-[#ff0000]">{SERVICE_SHUTDOWN_ALERT}</span>
            </div>
          )}
        <RoutesComponent />
        {isLogin && !userData?.is_admin && location?.pathname !== "/" && (
          <Footer />
        )}
      </>
      {/* ) : (
        <>Not Authorised</>
      )} */}
    </ErrorBoundary>
  );
}

export default App;
