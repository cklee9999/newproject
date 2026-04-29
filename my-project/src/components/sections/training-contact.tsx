"use client";

import * as React from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { submitContactForm } from "@/lib/api/contact";

export function TrainingContact() {
  const [formData, setFormData] = useState({ name: "", name_en: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) {
      setStatus("error");
      setErrorMessage("이름과 문의 내용은 필수 항목입니다.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const result = await submitContactForm(formData);

    if (result.success) {
      setStatus("success");
      setFormData({ name: "", name_en: "", email: "", message: "" });
    } else {
      setStatus("error");
      setErrorMessage(result.error || "메일 전송에 실패했습니다.");
    }
  };

  return (
    <section className="w-full py-2400 bg-background-default">
      <div className="container mx-auto px-400 flex flex-col gap-1200 items-center">
        <div className="flex flex-col gap-200 text-center">
          <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.1em]">Contact</span>
          <h2 className="text-5xl font-bold text-text-default">교육 문의 & 협업</h2>
          <p className="text-base text-text-secondary max-w-2xl">
            기업 출강, 온라인 강의 협업, 또는 디자인 관련 문의가 있으시면 편하게 연락주세요.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-background-default border border-border-default p-1000 rounded-600 shadow-xl max-w-[800px] w-full flex flex-col gap-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-600">
            <div className="flex flex-col gap-200">
              <label htmlFor="name" className="text-sm font-medium text-text-default">이름 <span className="text-red-500">*</span></label>
              <Input 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="이름을 입력하세요" 
                className="h-1200" 
                disabled={status === "loading" || status === "success"}
              />
            </div>
            <div className="flex flex-col gap-200">
              <label htmlFor="name_en" className="text-sm font-medium text-text-default">영문 이름</label>
              <Input 
                id="name_en"
                name="name_en"
                value={formData.name_en}
                onChange={handleChange}
                placeholder="영문 이름을 입력하세요 (선택)" 
                className="h-1200" 
                disabled={status === "loading" || status === "success"}
              />
            </div>
            <div className="flex flex-col gap-200 md:col-span-2">
              <label htmlFor="email" className="text-sm font-medium text-text-default">이메일</label>
              <Input 
                id="email"
                name="email"
                type="email" 
                value={formData.email}
                onChange={handleChange}
                placeholder="이메일 주소를 입력하세요" 
                className="h-1200" 
                disabled={status === "loading" || status === "success"}
              />
            </div>
          </div>
          <div className="flex flex-col gap-200">
            <label htmlFor="message" className="text-sm font-medium text-text-default">문의 내용 <span className="text-red-500">*</span></label>
            <textarea 
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="min-h-[160px] p-400 rounded-200 border border-border-default focus:outline-none focus:ring-2 focus:ring-border-brand resize-none text-base disabled:opacity-50"
              placeholder="문의하실 내용을 입력하세요"
              disabled={status === "loading" || status === "success"}
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-500 font-medium">{errorMessage}</p>
          )}

          {status === "success" && (
            <div className="p-400 bg-green-50 border border-green-200 rounded-200 text-green-700 font-medium">
              문의가 성공적으로 접수되었습니다. 최대한 빠르게 답변해 드리겠습니다.
            </div>
          )}

          <Button 
            type="submit" 
            size="lg" 
            className="w-full h-1200 text-lg font-bold"
            disabled={status === "loading" || status === "success"}
          >
            {status === "loading" ? "전송 중..." : status === "success" ? "전송 완료" : "메일 보내기"}
          </Button>
        </form>
      </div>
    </section>
  );
}
