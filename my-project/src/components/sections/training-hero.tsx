import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { cn } from "@/lib/utils";

export function TrainingHero() {
  return (
    <section className="w-full py-2400 flex flex-col items-center gap-1200 px-400">
      <div className="max-w-[800px] w-full flex flex-col items-center gap-600 text-center">
        <div className="bg-blue-50 px-300 py-100 rounded-full border border-blue-100">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            50+ Companies Trust Us
          </span>
        </div>
        
        <div className="flex flex-col gap-200">
          <h1 className="text-6xl md:text-7xl font-bold text-text-default tracking-tighter leading-tight">
            실무에서 바로 쓰는<br />
            <span className="text-text-brand">AI & Figma 실전 교육</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
            10년차 프로덕트 디자이너가 직접 가르치는<br />
            실습 중심 Figma & AI 교육.
          </p>
        </div>

        <ButtonGroup align="center" gap="md">
          <Button size="lg" className="px-800">교육 문의하기</Button>
          <Button variant="subtle" size="lg" className="px-800">강의 이력 보기</Button>
        </ButtonGroup>
      </div>

      <div className="w-full max-w-6xl aspect-[21/9] relative rounded-600 overflow-hidden shadow-2xl">
        <Image 
          src="/images/training-hero.png" 
          alt="Training Hero" 
          fill 
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}
