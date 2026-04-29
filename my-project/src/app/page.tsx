import { Header } from "@/components/sections/header";
import { HeroPanel } from "@/components/sections/hero-panel";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background-default">
      <Header />
      <main className="flex-1">
        <HeroPanel />
        <FeatureGrid 
          title="Why Choose NH Investment?" 
          subtitle="Discover the advantages of our professional financial services."
        />
        {/* Additional sections can be added here */}
        <section className="py-2400 bg-background-brand text-white text-center">
          <div className="container mx-auto px-400 flex flex-col gap-800 items-center">
            <h2 className="text-4xl font-bold">Ready to start your investment journey?</h2>
            <p className="text-xl opacity-80 max-w-2xl">
              Join thousands of investors who trust NH Investment & Securities for their financial future.
            </p>
            <div className="flex gap-400">
              <button className="bg-background-default text-text-brand px-800 py-300 rounded-200 font-bold hover:bg-gray-100 transition-colors">
                Open an Account
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

