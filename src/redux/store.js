import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import loginReducer from "./login/LoginSlice";
import registerReducer from "./register/registerSlice";
import customerReducer from "./customers/customerSlice";
import categoryReducer from "./category/categorySlice";
import cartReducer from "./cart/cartSlice";
import rootSaga from "./rootSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    login: loginReducer,
    register: registerReducer,
    customer: customerReducer,
    category: categoryReducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);
