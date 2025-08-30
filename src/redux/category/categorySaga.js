import axios from "axios";
import { takeLatest, call, put, select } from "redux-saga/effects";
import {
  setCategory,
  setCategoryError,
  addCategory,
  addCategorySuccess,
} from "./categorySlice";

function* fetchCategories() {
  try {
    const response = yield call(
      axios.get,
      "http://localhost:5000/api/category/get"
    );
    yield put(setCategory(response.data));
  } catch (err) {
    yield put(setCategoryError("Kategoriya ma'lumotlarini olishda xatolik"));
    console.error("Category fetch error:", err);
  }
}

function* deleteCategoryWorker(action) {
  try {
    const categoryId = action.payload;

    yield call(
      axios.delete,
      `http://localhost:5000/api/category/delete/${categoryId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );

    yield put({ type: "category/deleteCategorySuccess" });
    yield call(fetchCategories);
  } catch (err) {
    yield put(setCategoryError("Kategoriya o‘chirishda xatolik"));
    console.error("Delete category error:", err);
  }
}

function* updateCategoryWorker(action) {
  try {
    const { id, name } = action.payload;
    yield call(
      axios.put,
      `http://localhost:5000/api/category/update/${id}`,
      { name },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    yield put({ type: "category/updateCategorySuccess" });
    yield call(fetchCategories);
  } catch (err) {
    yield put(setCategoryError("Kategoriya tahrirlashda xatolik"));
    console.error("Update category error:", err);
  }
}

function* addCategoryWorker() {
  try {
    const categoryName = yield select((state) => state.category.categoryName);

    yield call(
      axios.post,
      "http://localhost:5000/api/category/add",
      { name: categoryName },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );

    yield put(addCategorySuccess());
    yield call(fetchCategories);
  } catch (err) {
    yield put(setCategoryError("Kategoriya qo'shishda xatolik"));
    console.error("Add category error:", err);
  }
}

export function* categorySaga() {
  yield takeLatest("category/fetchCategory", fetchCategories);
  yield takeLatest("category/addCategory", addCategoryWorker);
  yield takeLatest("category/deleteCategory", deleteCategoryWorker);
  yield takeLatest("category/updateCategory", updateCategoryWorker);
}
