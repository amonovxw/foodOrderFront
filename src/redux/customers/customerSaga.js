import { call, put, takeLatest } from "redux-saga/effects";
import axios from "axios";
import { setCustomers } from "./customerSlice";

function* fetchCustomers() {
  try {
    const token = localStorage.getItem("accessToken");
    const response = yield call(() =>
      axios.get("http://localhost:5000/api/student/get", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
    );
    yield put(setCustomers(response.data));
  } catch (error) {
    console.error(
      "Error fetching students:",
      error.response?.data || error.message
    );
  }
}

function* deleteCustomer(action) {
  try {
    const token = localStorage.getItem("accessToken");
    yield call(() =>
      axios.delete(
        `http://localhost:5000/api/student/delete/${action.payload}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
    );
    yield put({ type: "GET/CUSTOMERS" });
    if (action.onSuccess) action.onSuccess();
  } catch (err) {
    if (action.onError) action.onError(err.response?.data || err.message);
  }
}


function* customerSaga() {
  yield takeLatest("GET/CUSTOMERS", fetchCustomers);
  yield takeLatest("DELETE/CUSTOMERS", deleteCustomer);
}

export default customerSaga;
