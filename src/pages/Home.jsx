import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllSurah, setSearch, toggleFav } from "../features/quranSlice";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Home() {
  const dispatch = useDispatch();
  const { surahList, search, favorites } = useSelector((s) => s.quran);
  const { dark, setDark } = useTheme();

  useEffect(() => {
    dispatch(getAllSurah());
  }, [dispatch]);

  const filtered = surahList.filter((s) =>
    s.namaLatin.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={
        dark
          ? "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
          : "min-h-screen bg-gradient-to-br from-emerald-50 to-white text-gray-800"
      }
    >
      <div className="max-w-6xl mx-auto p-4">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-emerald-500">
            Qur’an App
          </h1>

          <div className="flex gap-3 items-center">
            <Link
              to="/fav"
              className="px-4 py-2 rounded-xl bg-emerald-500 text-black hover:scale-105 transition"
            >
              ⭐
            </Link>

            {/* DARK MODE BUTTON */}
            <button
              onClick={() => setDark(!dark)}
              className="px-3 py-2 rounded-xl bg-emerald-500 text-white hover:scale-105 transition"
            >
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <input
          placeholder="Search Surah..."
          className={
            dark
              ? "w-full p-3 mb-6 rounded-xl bg-white/10 backdrop-blur border border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              : "w-full p-3 mb-6 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-400"
          }
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />

        {/* LIST */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s) => (
            <Link to={`/surat/${s.nomor}`} key={s.nomor}>
              
              <div
                className={
                  dark
                    ? "group flex justify-between items-center p-5 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300"
                    : "group flex justify-between items-center p-5 rounded-2xl bg-white border shadow hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300"
                }
              >

                {/* LEFT */}
                <div className="flex items-center gap-4">
                  <span className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold">
                    {s.nomor}
                  </span>

                  <div>
                    <h3 className="font-bold group-hover:text-emerald-400 transition">
                      {s.namaLatin}
                    </h3>
                    <p className="text-sm opacity-70">{s.arti}</p>
                  </div>
                </div>

                {/* FAVORITE ICON */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dispatch(toggleFav(s.nomor));
                  }}
                  className="p-2 rounded-full hover:scale-110 transition"
                >
                  {favorites.includes(s.nomor) ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-6 h-6 text-emerald-400"
                    >
                      <path d="M12 21s-6.7-5.6-9.3-8.2A5.5 5.5 0 0112 4.5a5.5 5.5 0 019.3 8.3C18.7 15.4 12 21 12 21z"/>
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="w-6 h-6 text-gray-400 group-hover:text-emerald-400"
                    >
                      <path strokeWidth="2" d="M12 21s-6.7-5.6-9.3-8.2A5.5 5.5 0 0112 4.5a5.5 5.5 0 019.3 8.3C18.7 15.4 12 21 12 21z"/>
                    </svg>
                  )}
                </button>

              </div>

            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}