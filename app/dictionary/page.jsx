"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import AppHeader from "../workspace/_components/AppHeader";
import { Loader2, Volume2, BookOpen, Languages } from "lucide-react";

export default function DictionaryPage() {
  const searchParams = useSearchParams();
  const word = searchParams.get("word");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (word) fetchWord();
  }, [word]);

  const fetchWord = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/dictionary", { word });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <AppHeader hideSidebar />

      <div className="p-6 max-w-2xl mx-auto mt-10 space-y-6">
        <h2 className="text-2xl font-bold text-center">
          🔍 Kết quả cho:{" "}
          <span className="text-indigo-600">{word || "..."}</span>
        </h2>

        {/* Trạng thái loading */}
        {loading && (
          <div className="flex items-center justify-center gap-2 text-indigo-600">
            <Loader2 className="w-5 h-5 animate-spin" />
            <p>Đang tìm kiếm...</p>
          </div>
        )}

        {/* Kết quả */}
        {!loading && result?.found && (
          <div className="p-6 bg-white shadow-lg rounded-2xl border border-indigo-100 transition hover:shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-4xl font-bold text-indigo-700">
                {result.jp}
              </h3>
              <button
                onClick={() => speak(result.jp)}
                className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 transition"
              >
                <Volume2 className="w-4 h-4" /> Nghe
              </button>
            </div>

            <div className="mt-3 bg-indigo-50 p-3 rounded-xl text-gray-700 text-sm">
              <p>
                <Languages className="inline w-4 h-4 mr-1 text-indigo-500" />
                <b>Hiragana:</b> {result.reading}
              </p>
              <p>
                <b>Romaji:</b> {result.romaji}
              </p>
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded-xl">
              <p className="flex items-center gap-1 text-gray-800">
                <BookOpen className="w-4 h-4 text-indigo-500" />
                <b>Nghĩa tiếng Việt:</b>
              </p>
              <p className="mt-1 text-gray-600 leading-relaxed">
                {result.vietnameseMeaning}
              </p>
            </div>
          </div>
        )}

        {/* Không có kết quả */}
        {!loading && !result?.found && word && (
          <p className="text-gray-500 text-center italic">
            Không tìm thấy kết quả phù hợp 😢
          </p>
        )}
      </div>
    </div>
  );
}
