import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { StatCard } from "@/components/ui/stat-card";

export function TrainingAbout() {
  const stats = [
    { label: "디자인 실무 경력", value: "10년+" },
    { label: "기업 출강", value: "50개+" },
    { label: "커뮤니티 멤버", value: "4,000+" },
    { label: "Figma 전문 서적", value: "3권" },
  ];

  return (
    <section className="w-full py-2400 bg-background-default">
      <div className="container mx-auto px-400 flex flex-col gap-1200 items-center">
        <div className="flex flex-col gap-200 text-center">
          <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.1em]">About Me</span>
          <h2 className="text-5xl font-bold text-text-default">성함을 적어주세요</h2>
          <p className="text-base text-text-secondary">10년 이상의 실무 경험에서 쌓아온 전문 역량입니다.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-1600 items-center max-w-6xl w-full">
          {/* Avatar */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-2400 h-2400 rounded-full overflow-hidden shadow-xl border-4 border-white">
              <Image 
                src="/images/instructor.png" 
                alt="Instructor" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Bio & Stats */}
          <div className="lg:col-span-8 flex flex-col gap-800">
            <p className="text-xl text-gray-700 leading-relaxed font-medium">
              2014년부터 디자인 실무를 시작하여, 현재는 high stand 대표이자 Figma 전문 에듀케이터로 활동하고 있습니다. 
              복잡한 도구를 쉽게, 이론보다는 실습으로, 현장에서 바로 쓸 수 있는 교육을 지향합니다. 
              Figma 전문 서적 3권을 출간했으며, 2023년부터 Figmapedia를 운영하고, 4,000명 규모의 국내 최대 Figma & 디자인 커뮤니티를 이끌고 있습니다.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-400">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
