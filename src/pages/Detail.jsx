import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getDetail } from "../features/quranSlice";
import { useTheme } from "../context/ThemeContext";

export default function Detail() {
  const { nomor } = useParams();
  const dispatch = useDispatch();
  const { detail } = useSelector((s) => s.quran);
  const { dark } = useTheme();

  useEffect(() => {
    dispatch(getDetail(nomor));
  }, [nomor]);

  if (!detail) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div
      className={
        dark
          ? "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
          : "min-h-screen bg-gradient-to-br from-emerald-50 to-white text-gray-800"
      }
    >
      <div className="max-w-4xl mx-auto p-4">

        {/* BACK */}
        <Link to="/" className="text-emerald-400 mb-4 inline-block">
          ← Back
        </Link>

        {/* HEADER */}
        <div
          className={
            dark
              ? "bg-white/5 border border-white/10 p-6 rounded-2xl mb-6 text-center"
              : "bg-white border p-6 rounded-2xl mb-6 text-center shadow"
          }
        >
          <h1 className="text-2xl font-bold mb-1">
            {detail.namaLatin}
          </h1>

          <p className="opacity-70 mb-3">
            {detail.arti} • {detail.jumlahAyat} Ayat
          </p>

          <audio controls className="w-full max-w-md mx-auto">
            <source src={detail.audioFull["05"]} type="audio/mpeg" />
          </audio>
        </div>

        {/* AYAT */}
        <div className="space-y-5">
          {detail.ayat.map((a) => (
            <div
              key={a.nomorAyat}
              className={
                dark
                  ? "bg-white/5 border border-white/10 p-5 rounded-2xl"
                  : "bg-white border p-5 rounded-2xl shadow"
              }
            >

              <div className="flex justify-between mb-4">
                <span className="bg-emerald-500 w-8 h-8 flex items-center justify-center rounded-full text-white text-sm">
                  {a.nomorAyat}
                </span>

                <h2
                  className="text-2xl text-right leading-loose"
                  dir="rtl"
                >
                  {a.teksArab}
                </h2>
              </div>

              <p className="text-emerald-400 italic text-right mb-2">
                {a.teksLatin}
              </p>

              <p className="text-sm opacity-80">
                {a.teksIndonesia}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}