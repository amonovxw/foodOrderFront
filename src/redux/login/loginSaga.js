import { put, takeEvery } from "redux-saga/effects";
import axios from "axios";
import { loginRequest, loginSuccess, loginFailure } from "./LoginSlice";

function* workLogin(action) {
  try {
    yield put(loginRequest());
    const { email, password } = action.payload;
    const response = yield axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    yield localStorage.setItem("accessToken", response.data.accessToken);
    yield localStorage.setItem("refreshToken", response.data.refreshToken);
    yield localStorage.setItem("roles", response.data.roles);
    yield localStorage.setItem("authTime", Date.now());

    yield put(loginSuccess(response.data));
  } catch (error) {
    yield put(
      loginFailure(error.response?.data?.message || "Xatolik yuz berdi")
    );
  }
}

export function* loginSaga() {
  yield takeEvery("WORK/LOGIN", workLogin);
}
