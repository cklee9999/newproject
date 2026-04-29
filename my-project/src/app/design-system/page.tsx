"use client";

import React, { useState } from "react";
import { primitives, semantic } from "@/styles/tokens";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Copy, Check, Palette, Component as ComponentIcon, Type, Move, Layout } from "lucide-react";

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState<"tokens" | "components" | "sections">("tokens");

  return (
    <div className="min-h-screen bg-background-secondary p-800">
      <div className="max-w-6xl mx-auto flex flex-col gap-800">
        <header className="flex flex-col gap-200">
          <h1 className="text-4xl font-bold text-text-default">Design System</h1>
          <p className="text-lg text-text-secondary">팀을 위한 디자인 토큰 및 UI 컴포넌트 라이브러리</p>
        </header>

        <Tabs>
          <TabsList>
            <TabsTrigger active={activeTab === "tokens"} onClick={() => setActiveTab("tokens")}>
              <div className="flex items-center gap-200">
                <Palette size={20} />
                <span>Tokens</span>
              </div>
            </TabsTrigger>
            <TabsTrigger active={activeTab === "components"} onClick={() => setActiveTab("components")}>
              <div className="flex items-center gap-200">
                <ComponentIcon size={20} />
                <span>Components</span>
              </div>
            </TabsTrigger>
            <TabsTrigger active={activeTab === "sections"} onClick={() => setActiveTab("sections")}>
              <div className="flex items-center gap-200">
                <Layout size={20} />
                <span>Sections</span>
              </div>
            </TabsTrigger>
          </TabsList>

          <TabsContent active={activeTab === "tokens"}>
            <div className="flex flex-col gap-1600">
              {/* Colors */}
              <section className="flex flex-col gap-600">
                <div className="flex items-center gap-200 border-b border-border-default pb-200">
                  <Palette className="text-text-brand" />
                  <h2 className="text-2xl font-bold">Colors</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-800">
                  <ColorSection title="Primitives" colors={primitives} />
                  <ColorSection title="Semantic" colors={semantic.color} />
                </div>
              </section>

              {/* Typography */}
              <section className="flex flex-col gap-600">
                <div className="flex items-center gap-200 border-b border-border-default pb-200">
                  <Type className="text-text-brand" />
                  <h2 className="text-2xl font-bold">Typography</h2>
                </div>
                <Card className="p-600">
                  <div className="flex flex-col gap-600">
                    <TypographyItem label="Display" className="text-4xl font-bold" />
                    <TypographyItem label="Heading" className="text-2xl font-semibold" />
                    <TypographyItem label="Subheading" className="text-xl font-medium" />
                    <TypographyItem label="Body Base" className="text-base" />
                    <TypographyItem label="Body Small" className="text-sm" />
                  </div>
                </Card>
              </section>

              {/* Spacing */}
              <section className="flex flex-col gap-600">
                <div className="flex items-center gap-200 border-b border-border-default pb-200">
                  <Move className="text-text-brand" />
                  <h2 className="text-2xl font-bold">Spacing</h2>
                </div>
                <Card className="p-600">
                  <div className="flex flex-col gap-400">
                    {Object.entries(semantic.spacing).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-400">
                        <span className="w-1600 text-sm font-mono text-text-tertiary">{key} ({value})</span>
                        <div 
                          className="h-400 bg-background-brand rounded-100" 
                          style={{ width: value }}
                        />
                      </div>
                    ))}
                  </div>
                </Card>
              </section>
            </div>
          </TabsContent>

          <TabsContent active={activeTab === "components"}>
            <div className="flex flex-col gap-1600">
              {/* Buttons */}
              <section className="flex flex-col gap-600">
                <h2 className="text-2xl font-bold border-b border-border-default pb-200">Buttons</h2>
                <div className="grid grid-cols-1 gap-600">
                  <ComponentExample 
                    title="Variants" 
                    code={`<Button variant="primary">Primary</Button>\n<Button variant="secondary">Secondary</Button>\n<Button variant="outline">Outline</Button>\n<Button variant="danger">Danger</Button>`}
                  >
                    <div className="flex flex-wrap gap-400">
                      <Button variant="primary">Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="danger">Danger</Button>
                      <Button variant="warning">Warning</Button>
                      <Button variant="positive">Positive</Button>
                    </div>
                  </ComponentExample>

                  <ComponentExample 
                    title="Sizes" 
                    code={`<Button size="sm">Small</Button>\n<Button size="md">Medium</Button>\n<Button size="lg">Large</Button>`}
                  >
                    <div className="flex items-center gap-400">
                      <Button size="sm">Small</Button>
                      <Button size="md">Medium</Button>
                      <Button size="lg">Large</Button>
                    </div>
                  </ComponentExample>

                  <ComponentExample 
                    title="Button Group" 
                    code={`<ButtonGroup align="start">\n  <Button>One</Button>\n  <Button variant="outline">Two</Button>\n</ButtonGroup>`}
                  >
                    <div className="flex flex-col gap-600 w-full">
                      <ButtonGroup align="start">
                        <Button>Start 1</Button>
                        <Button variant="outline">Start 2</Button>
                      </ButtonGroup>
                      <ButtonGroup align="center">
                        <Button>Center 1</Button>
                        <Button variant="outline">Center 2</Button>
                      </ButtonGroup>
                      <ButtonGroup align="justify">
                        <Button>Justify 1</Button>
                        <Button variant="outline">Justify 2</Button>
                      </ButtonGroup>
                    </div>
                  </ComponentExample>
                </div>
              </section>

              {/* Inputs */}
              <section className="flex flex-col gap-600">
                <h2 className="text-2xl font-bold border-b border-border-default pb-200">Inputs</h2>
                <ComponentExample 
                  title="Text Input" 
                  code={`<Input placeholder="Enter your text..." />`}
                >
                  <div className="max-w-md w-full">
                    <Input placeholder="이름을 입력하세요" />
                  </div>
                </ComponentExample>
              </section>

              {/* Cards */}
              <section className="flex flex-col gap-600">
                <h2 className="text-2xl font-bold border-b border-border-default pb-200">Cards</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-600">
                  <ComponentExample 
                    title="Default Card" 
                    code={`<Card>\n  <CardHeader>Title</CardHeader>\n  <CardContent>Content</CardContent>\n</Card>`}
                  >
                    <Card className="w-full">
                      <CardHeader>
                        <h3 className="text-lg font-bold">카드 제목</h3>
                        <p className="text-sm text-text-secondary">설명 텍스트입니다.</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-base text-text-default">여기에 카드 내용을 작성합니다.</p>
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline" size="sm" className="w-full">확인</Button>
                      </CardFooter>
                    </Card>
                  </ComponentExample>

                  <ComponentExample 
                    title="Ghost Variant" 
                    code={`<Card variant="ghost">...</Card>`}
                  >
                    <Card variant="ghost" className="w-full">
                      <CardHeader>
                        <h3 className="text-lg font-bold">고스트 카드</h3>
                      </CardHeader>
                      <CardContent>
                        <p className="text-base text-text-secondary">배경색만 살짝 들어간 스타일입니다.</p>
                      </CardContent>
                    </Card>
                  </ComponentExample>
                </div>
              </section>
            </div>
          </TabsContent>

          <TabsContent active={activeTab === "sections"}>
            <div className="flex flex-col gap-1600">
              <section className="flex flex-col gap-600">
                <h2 className="text-2xl font-bold border-b border-border-default pb-200">Page Sections</h2>
                <p className="text-text-secondary">페이지 구성을 위한 대형 섹션 컴포넌트들입니다.</p>
                
                <div className="flex flex-col gap-1200">
                  <div className="flex flex-col gap-400">
                    <h3 className="text-lg font-bold">Header</h3>
                    <div className="border border-border-default rounded-200 overflow-hidden bg-background-secondary p-400">
                      <div className="bg-background-default border border-border-default h-2400 flex items-center justify-center text-text-tertiary">
                        Header Component (See Main Page)
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-400">
                    <h3 className="text-lg font-bold">Footer</h3>
                    <div className="border border-border-default rounded-200 overflow-hidden bg-background-secondary p-400">
                      <div className="bg-white border border-border-default h-2400 flex items-center justify-center text-text-tertiary">
                        Footer Component (See Main Page)
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function ColorSection({ title, colors }: { title: string; colors: any }) {
  return (
    <div className="flex flex-col gap-400">
      <h3 className="text-lg font-semibold text-text-secondary">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-300">
        {Object.entries(colors).map(([key, value]) => {
          if (typeof value === "object") {
            return Object.entries(value as object).map(([subKey, subValue]) => (
              <ColorSwatch key={`${key}-${subKey}`} name={`${key}-${subKey}`} value={subValue as string} />
            ));
          }
          return <ColorSwatch key={key} name={key} value={value as string} />;
        })}
      </div>
    </div>
  );
}

function ColorSwatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex flex-col gap-100 group">
      <div 
        className="w-full h-1600 rounded-200 border border-border-default transition-transform group-hover:scale-105" 
        style={{ backgroundColor: value }}
      />
      <div className="flex flex-col">
        <span className="text-xs font-bold truncate">{name}</span>
        <span className="text-[10px] font-mono text-text-tertiary uppercase">{value}</span>
      </div>
    </div>
  );
}

function TypographyItem({ label, className }: { label: string; className: string }) {
  return (
    <div className="flex flex-col gap-100 border-l-4 border-border-brand pl-400">
      <span className="text-xs font-mono text-text-tertiary">{label}</span>
      <p className={className}>The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function ComponentExample({ title, code, children }: { title: string; code: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="overflow-hidden">
      <div className="px-600 py-300 bg-background-secondary border-b border-border-default flex justify-between items-center">
        <h4 className="text-sm font-bold">{title}</h4>
        <button 
          onClick={copyToClipboard}
          className="text-text-tertiary hover:text-text-brand transition-colors p-100 rounded-100 hover:bg-background-default"
        >
          {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
        </button>
      </div>
      <div className="p-800 flex justify-center items-center bg-background-default">
        {children}
      </div>
      <pre className="p-400 bg-gray-900 text-gray-100 text-xs overflow-x-auto font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </Card>
  );
}
