import { useSelector, useDispatch } from "react-redux";
import { toggleFav } from "../features/quranSlice";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Favorites() {
  const dispatch = useDispatch();
  const { surahList, favorites } = useSelector((s) => s.quran);
  const { dark } = useTheme();

  const fav = surahList.filter((s) => favorites.includes(s.nomor));

  return (
    <div
      className={
        dark
          ? "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-4"
          : "min-h-screen bg-gradient-to-br from-emerald-50 to-white text-gray-800 p-4"
      }
    >
      <div className="max-w-4xl mx-auto">

        <Link to="/" className="text-emerald-400 mb-4 inline-block">
          ← Back
        </Link>

        <h1 className="text-2xl font-bold mb-6">
          Favorites
        </h1>

        {fav.length === 0 ? (
          <p className="opacity-70">Belum ada favorit</p>
        ) : (
          <div className="space-y-4">

            {fav.map((s) => (
              <Link to={`/surat/${s.nomor}`} key={s.nomor}>

                <div
                  className={
                    dark
                      ? "flex justify-between items-center p-5 rounded-2xl bg-white/5 border border-white/10 hover:scale-[1.02] transition"
                      : "flex justify-between items-center p-5 rounded-2xl bg-white border shadow hover:scale-[1.02] transition"
                  }
                >

                  <div className="flex items-center gap-4">
                    <span className="bg-emerald-500 text-white w-10 h-10 flex items-center justify-center rounded-full">
                      {s.nomor}
                    </span>

                    <div>
                      <h3 className="font-bold">
                        {s.namaLatin}
                      </h3>
                      <p className="text-sm opacity-70">
                        {s.arti}
                      </p>
                    </div>
                  </div>

                  {/* REMOVE FAVORITE */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      dispatch(toggleFav(s.nomor));
                    }}
                    className="p-2 hover:scale-110 transition"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-6 h-6 text-emerald-400"
                    >
                      <path d="M12 21s-6.7-5.6-9.3-8.2A5.5 5.5 0 0112 4.5a5.5 5.5 0 019.3 8.3C18.7 15.4 12 21 12 21z"/>
                    </svg>
                  </button>

                </div>

              </Link>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}