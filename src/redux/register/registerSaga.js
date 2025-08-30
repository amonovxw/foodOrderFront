// redux/register/registerSaga.js
import { put, takeLatest } from "redux-saga/effects";
import axios from "axios";
import {
  registerRequest,
  registerSuccess,
  registerFailure,
} from "./registerSlice";

function* handleRegister(action) {
  try {
    yield put(registerRequest());
    yield axios.post("http://localhost:5000/api/auth/register", action.payload);
    yield put(registerSuccess());
  } catch (error) {
    yield put(
      registerFailure(error.response?.data?.message || "Serverda xatolik")
    );
  }
}

function* RegisterSaga() {
  yield takeLatest("REGISTER/START", handleRegister);
}

export default RegisterSaga;
