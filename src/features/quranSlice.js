import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAllSurah, fetchDetailSurah } from "../services/quranApi";

export const getAllSurah = createAsyncThunk("quran/getAll", async () => {
  const res = await fetchAllSurah();
  return res.data.data;
});

export const getDetail = createAsyncThunk("quran/getDetail", async (nomor) => {
  const res = await fetchDetailSurah(nomor);
  return res.data.data;
});

const initialState = {
  surahList: [],
  detail: null,
  loading: false,
  search: "",
  favorites: JSON.parse(localStorage.getItem("fav")) || [],
};

const slice = createSlice({
  name: "quran",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    toggleFav: (state, action) => {
      const id = action.payload;
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((f) => f !== id);
      } else {
        state.favorites.push(id);
      }
      localStorage.setItem("fav", JSON.stringify(state.favorites));
    },
  },
  extraReducers: (b) => {
    b.addCase(getAllSurah.pending, (s) => {
      s.loading = true;
    });
    b.addCase(getAllSurah.fulfilled, (s, a) => {
      s.loading = false;
      s.surahList = a.payload;
    });
    b.addCase(getDetail.fulfilled, (s, a) => {
      s.detail = a.payload;
    });
  },
});

export const { setSearch, toggleFav } = slice.actions;
export default slice.reducer;