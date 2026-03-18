"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function Billing() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await axios.get("/api/plans");
        setPlans(res.data);
      } catch (error) {
        console.error("Lỗi khi tải gói:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId) => {
    try {
      const res = await axios.post("/api/payment", { planId });
      window.location.href = res.data.paymentUrl; // chuyển sang Momo sandbox
    } catch (error) {
      console.error("Lỗi khi thanh toán:", error);
      alert("Không thể khởi tạo thanh toán. Vui lòng thử lại!");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Nâng cấp tài khoản</h1>

      {loading ? (
        <p>Đang tải gói dịch vụ...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.planId}
              className={`border-2 flex flex-col justify-between transition hover:scale-105 ${
                selectedPlan === plan.planId
                  ? "border-primary"
                  : "border-gray-200"
              }`}
            >
              <div>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">
                    {plan.name}
                  </CardTitle>
                  <p className="text-gray-500">{plan.description}</p>
                </CardHeader>

                <CardContent>
                  <p
                    className="font-semibold mb-4 text-primary"
                    style={{
                      fontSize: "clamp(0.875rem, 2vw + 0.5rem, 1.5rem)",
                    }}
                  >
                    {plan.price === 0
                      ? "Miễn phí"
                      : plan.price.toLocaleString("vi-VN", {
                          style: "currency",
                          currency: "VND",
                        })}
                    /tháng
                  </p>

                  <ul className="space-y-2 mb-6">
                    {plan.features?.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <Check className="w-4 h-4 text-green-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <div className="p-4 pt-0">
                <Button
                  className="w-full"
                  onClick={() => handleSubscribe(plan.planId)}
                  disabled={plan.price === 0}
                >
                  {plan.price === 0 ? "Gói hiện tại" : "Đăng ký ngay"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
