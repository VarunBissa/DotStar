"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HeritageStatement } from "@/components/HeritageStatement";
import { SwatchSwitcher } from "@/components/SwatchSwitcher";
import { CustomDesignSection } from "@/components/CustomDesignSection";
import { FabricSpecTable } from "@/components/FabricSpecTable";
import { QuoteInquiryCard } from "@/components/QuoteInquiryCard";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedCollection, setSelectedCollection] = useState<string | undefined>(
    undefined
  );

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HeritageStatement />
        <SwatchSwitcher onSelectCollection={setSelectedCollection} />
        <CustomDesignSection />
        <FabricSpecTable />
        <QuoteInquiryCard selectedCollection={selectedCollection} />
      </main>
      <Footer />
    </>
  );
}
