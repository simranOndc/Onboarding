import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import { encryptTransform } from "redux-persist-transform-encrypt";
import persistStore from "redux-persist/es/persistStore";
import storage from "redux-persist/lib/storage";
import actionCenterSlice from "./actionCenter/actionCenterSlice";
import checkNowPayloadSlice from "./actionCenter/checkNowPayloadSlice";
import checkNowSlice from "./actionCenter/checkNowSlice";
import countSlice from "./actionCenter/countSlice";
import issuesSlice from "./issues/issuesSlice";
import kycSlice from "./kyc/kycSlice";
import loginSlice from "./login/loginSlice";
import miscSlice from "./misc";
import refreshHeaderSlice from "./refreshHeader/refreshHeaderSlice";
import signUpDetailsSlice from "./signUpDetails/signUpDetailsSlice";
import userSlice from "./userDetails/userSlice";
import filterSearchSlice from "./filterSearchPayload/filterSearchSlice";
import selectOrganisationSlice from "./selectOrganisation/selectOrganisationSlice";

const ENABLE_REDUX_DEV_TOOLS =
  process.env.REACT_APP_ENABLE_REDUX_DEV_TOOLS === "YES";

const encryptor = encryptTransform({
  secretKey: process.env.REACT_APP_REDUX_ENCRYPTION_SECRET_KEY,
  onError: function () {
    // Handle the error.
  },
});

const reducers = combineReducers({
  isLogin: loginSlice,
  misc: miscSlice,
  userDetails: userSlice,
  refresh: refreshHeaderSlice,
  actionCenterSlice: actionCenterSlice,
  countSlice: countSlice,
  checkNowSlice: checkNowSlice,
  checkNowPayloadSlice: checkNowPayloadSlice,
  issuesSlice: issuesSlice,
  kycSlice: kycSlice,
  signUpDetailsSlice: signUpDetailsSlice,
  filterSearchSlice: filterSearchSlice,
  selectOrganisationSlice: selectOrganisationSlice,
});

const persistConfig = {
  key: "root",
  storage: storage,
  timeout: null,
  transforms: [encryptor],
  blacklist: ["filterSearchSlice"], // Exclude filterSearchSlice from persistence
};

const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
  reducer: persistedReducer,
  devTools: ENABLE_REDUX_DEV_TOOLS,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
