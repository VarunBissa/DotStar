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
import type { FabricSpec } from "@/data/catalog";

export default function HomePage() {
  const [selectedCollection, setSelectedCollection] = useState<string | undefined>(
    undefined
  );
  const [selectedColorway, setSelectedColorway] = useState<string | undefined>(
    undefined
  );
  const [selectedFabric, setSelectedFabric] = useState<string | undefined>(
    undefined
  );

  function handleSelectCollection(collectionName: string, colorwayLabel?: string) {
    setSelectedCollection(collectionName);
    setSelectedColorway(colorwayLabel);
  }

  function handleSelectFabric(fabric: FabricSpec) {
    setSelectedFabric(fabric.name);
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HeritageStatement />
        <SwatchSwitcher onSelectCollection={handleSelectCollection} />
        <CustomDesignSection />
        <FabricSpecTable
          selectedFabric={selectedFabric}
          onSelectFabric={handleSelectFabric}
        />
        <QuoteInquiryCard
          selectedCollection={selectedCollection}
          selectedColorway={selectedColorway}
          selectedFabric={selectedFabric}
        />
      </main>
      <Footer />
    </>
  );
}
