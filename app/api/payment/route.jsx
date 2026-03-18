import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/config/db";
import { PlansTable } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const { planId } = await req.json();

    // ✅ Lấy thông tin gói từ database
    const [plan] = await db
      .select()
      .from(PlansTable)
      .where(eq(PlansTable.planId, planId));

    if (!plan) {
      return NextResponse.json(
        { error: "Không tìm thấy gói dịch vụ." },
        { status: 404 }
      );
    }

    // ⚙️ Thông tin cấu hình MoMo sandbox
    const partnerCode = "MOMOBKUN20180529";
    const accessKey = "klm05TvNBzhg7h7j";
    const secretKey = "at67qH6mk8w5Y1nAyMoYKMWACiEi2bsa";
    const endpoint = "https://test-payment.momo.vn/v2/gateway/api/create";

    const redirectUrl = "http://localhost:3000/workspace/billing"; // nơi quay lại sau khi thanh toán
    const ipnUrl = "http://localhost:3000/api/payment/ipn"; // endpoint nhận thông báo MoMo

    const orderId = partnerCode + Date.now();
    const requestId = orderId;
    const orderInfo = `Thanh toán gói ${plan.name}`;
    const amount = plan.price;
    const requestType = "captureWallet";

    // ✅ Tạo chuỗi ký hash theo hướng dẫn MoMo
    const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;
    const signature = crypto
      .createHmac("sha256", secretKey)
      .update(rawSignature)
      .digest("hex");

    // ✅ Dữ liệu gửi đến MoMo
    const body = {
      partnerCode,
      accessKey,
      requestId,
      amount,
      orderId,
      orderInfo,
      redirectUrl,
      ipnUrl,
      requestType,
      extraData: "",
      signature,
      lang: "vi",
    };

    // ✅ Gửi request sang MoMo
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (data?.payUrl) {
      // Trả về link thanh toán để redirect
      return NextResponse.json({ paymentUrl: data.payUrl });
    } else {
      console.error("MoMo response error:", data);
      return NextResponse.json(
        { error: "Không thể khởi tạo thanh toán MoMo." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Lỗi thanh toán MoMo:", error);
    return NextResponse.json(
      { error: "Lỗi hệ thống khi khởi tạo thanh toán." },
      { status: 500 }
    );
  }
}
