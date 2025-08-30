import { all } from "redux-saga/effects";
import { loginSaga } from "./login/LoginSaga";
import RegisterSaga from "./register/registerSaga";
import customerSaga from "./customers/customerSaga";
import { categorySaga } from "./category/categorySaga";
import { cartSaga } from "./cart/cartSaga";

export default function* rootSaga() {
  yield all([
    loginSaga(),
    RegisterSaga(),
    customerSaga(),
    categorySaga(),
    cartSaga(),
  ]);
}
