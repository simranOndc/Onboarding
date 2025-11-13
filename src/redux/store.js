import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import { encryptTransform } from "redux-persist-transform-encrypt";
import persistStore from "redux-persist/es/persistStore";
import storage from "redux-persist/lib/storage";
import actionCenterSlice from "./actionCenter/actionCenterSlice";
import loginSlice from "./login/loginSlice";
import miscSlice from "./misc";
import refreshHeaderSlice from "./refreshHeader/refreshHeaderSlice";
import userSlice from "./userDetails/userSlice";
import countSlice from "./actionCenter/countSlice";
import checkNowSlice from "./actionCenter/checkNowSlice";
import checkNowPayloadSlice from "./actionCenter/checkNowPayloadSlice";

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
});

const persistConfig = {
  key: "root",
  storage: storage,
  timeout: null,
  transforms: [encryptor],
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
