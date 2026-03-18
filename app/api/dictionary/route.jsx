import { NextResponse } from "next/server";
import axios from "axios";
import * as wanakana from "wanakana";

/* ======================================================
 🧠 1️⃣ UTIL: Nhận diện tiếng Nhật
====================================================== */
function isJapanese(text) {
  return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf\uF900-\uFAFF]/.test(text);
}

/* ======================================================
 🌐 2️⃣ DỊCH VĂN BẢN: MyMemory → fallback LibreTranslate
====================================================== */
async function translateText(text, from, to) {
  if (!text) return "";

  const encoded = encodeURIComponent(text);
  // ✅ FIX: Dùng email hợp lệ trong `de=` để tránh lỗi “INVALID EMAIL PROVIDED”
  const memoryURL = `https://api.mymemory.translated.net/get?q=${encoded}&langpair=${from}|${to}&de=app@mydictionary.com`;

  try {
    const res = await axios.get(memoryURL);
    const translated = res.data?.responseData?.translatedText?.trim();

    // ⚠ Bỏ qua các kết quả lỗi
    if (translated && !/invalid email/i.test(translated)) {
      return translated;
    } else {
      console.warn("⚠ Kết quả dịch không hợp lệ:", translated);
    }
  } catch (err) {
    console.warn("⚠ MyMemory lỗi:", err.message);
  }

  // 🔁 Fallback sang LibreTranslate nếu MyMemory fail
  try {
    const fallback = await axios.post("https://libretranslate.de/translate", {
      q: text,
      source: from,
      target: to,
      format: "text",
    });
    return fallback.data?.translatedText?.trim() || "";
  } catch (err) {
    console.error("❌ Cả 2 dịch vụ đều lỗi:", err.message);
    return "";
  }
}

/* ======================================================
 📘 3️⃣ TRA TỪ: Lấy dữ liệu từ Jisho.org (fix 403)
====================================================== */
async function fetchFromJisho(word) {
  try {
    const url = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(
      word
    )}`;
    const res = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
        Accept: "application/json",
      },
    });

    return res.data?.data?.[0] || null;
  } catch (err) {
    console.error("❌ Lỗi gọi Jisho:", err.response?.status, err.message);
    return null;
  }
}

/* ======================================================
 🧩 4️⃣ XỬ LÝ: Từ tiếng Nhật → tiếng Việt
====================================================== */
async function handleJapaneseWord(word) {
  const data = await fetchFromJisho(word);
  if (!data) return { found: false };

  const jp = data.japanese?.[0]?.word || word;
  const reading = data.japanese?.[0]?.reading || wanakana.toHiragana(jp);
  const romaji = wanakana.toRomaji(reading);
  const englishMeaning =
    data.senses?.[0]?.english_definitions?.join(", ") || "";

  const vietnameseMeaning = await translateText(englishMeaning, "en", "vi");

  return {
    found: true,
    type: "ja-vi",
    jp,
    reading,
    romaji,
    englishMeaning,
    vietnameseMeaning,
  };
}

/* ======================================================
 🧩 5️⃣ XỬ LÝ: Từ tiếng Việt → tiếng Nhật
====================================================== */
async function handleVietnameseWord(word) {
  const jp = await translateText(word, "vi", "ja");
  if (!jp) return { found: false };

  const data = await fetchFromJisho(jp);

  // Nếu Jisho không có dữ liệu, trả fallback cơ bản
  if (!data) {
    const reading = wanakana.toHiragana(jp);
    const romaji = wanakana.toRomaji(reading);
    return {
      found: true,
      type: "vi-ja",
      jp,
      reading,
      romaji,
      englishMeaning: "",
      vietnameseMeaning: word,
    };
  }

  const reading = data.japanese?.[0]?.reading || wanakana.toHiragana(jp);
  const romaji = wanakana.toRomaji(reading);
  const englishMeaning =
    data.senses?.[0]?.english_definitions?.join(", ") || "";

  return {
    found: true,
    type: "vi-ja",
    jp,
    reading,
    romaji,
    englishMeaning,
    vietnameseMeaning: word,
  };
}

/* ======================================================
 🚀 6️⃣ ROUTE HANDLER: /api/dictionary
====================================================== */
export async function POST(req) {
  try {
    const { word } = await req.json();
    if (!word || word.trim() === "") {
      return NextResponse.json({ found: false });
    }

    const isJP = isJapanese(word);
    console.log(`🔍 Tra từ: "${word}" | Ngôn ngữ: ${isJP ? "Nhật" : "Việt"}`);

    const result = isJP
      ? await handleJapaneseWord(word)
      : await handleVietnameseWord(word);

    return NextResponse.json(result);
  } catch (err) {
    console.error("❌ Lỗi tổng:", err.message);
    return NextResponse.json(
      { found: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: "Phương thức GET không được hỗ trợ" },
    { status: 405 }
  );
}
