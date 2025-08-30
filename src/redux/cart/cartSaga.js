import { takeLatest, call, put } from "redux-saga/effects";
import axios from "axios";
import {
  addToCartRequest,
  addToCartSuccess,
  addToCartFailure,
  fetchCartRequest,
  fetchCartSuccess,
  fetchCartFailure,
} from "./cartSlice";

const API_URL = "http://localhost:5000/api/cart";

function fetchCartsApi() {
  return axios.get(`${API_URL}/all`);
}

function addToCartApi(food) {
  const imagePath =
    food.images && food.images.length > 0 ? food.images[0].path : null;

  return axios.post(`${API_URL}/add`, {
    title: food.name,
    description: food.description,
    price: food.price,
    quantity: 1,
    image: imagePath,
  });
}

function* fetchCartWorker() {
  try {
    const res = yield call(fetchCartsApi);
    yield put(fetchCartSuccess(res.data));
  } catch (error) {
    yield put(fetchCartFailure(error.message));
  }
}

function* addToCartWorker(action) {
  try {
    const res = yield call(addToCartApi, action.payload);
    yield put(addToCartSuccess(res.data));
  } catch (error) {
    yield put(addToCartFailure(error.message));
  }
}

export function* cartSaga() {
  yield takeLatest(fetchCartRequest.type, fetchCartWorker);
  yield takeLatest(addToCartRequest.type, addToCartWorker);
}
