import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

export function TrainingServices() {
  const services = [
    {
      title: "Figma 실무 튜토리얼",
      description: "초보부터 실무자까지, 현장에서 바로 쓸 수 있는 Figma 워크플로우를 가르칩니다. 실제 프로젝트 데이터를 활용하여 효율적인 협업 프로세스를 익힙니다.",
    },
    {
      title: "디자인 시스템 구축",
      description: "실제 프로젝트 기반으로 확장 가능한 디자인 시스템을 함께 만듭니다. 토큰 기반의 체계적인 설계와 컴포넌트 라이브러리 구축 노하우를 공유합니다.",
    },
    {
      title: "AI 디자인 교육",
      description: "실무에서 바로 활용할 수 있는 AI 기반 디자인 워크플로우를 교육합니다. 최신 AI 툴을 활용한 생산성 극대화와 창의적인 문제 해결 방법을 다룹니다.",
    },
  ];

  return (
    <section className="w-full py-2400 bg-background-secondary">
      <div className="container mx-auto px-400 flex flex-col gap-1200 items-center">
        <div className="flex flex-col gap-200 text-center">
          <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.1em]">Services</span>
          <h2 className="text-5xl font-bold text-text-default">실습 중심의 교육</h2>
          <p className="text-base text-text-secondary max-w-xl">
            듣기만 하는 강의는 그만. 실제 프로젝트 기반의 핸즈온 교육으로 현장에서 바로 적용할 수 있는 스킬을 익힙니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-800 max-w-6xl w-full">
          {services.map((service, index) => (
            <Card key={index} className="border-border-default hover:border-text-brand transition-colors cursor-default">
              <CardHeader>
                <h3 className="text-2xl font-bold text-text-default">{service.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-base text-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
