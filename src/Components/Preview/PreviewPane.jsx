import React from "react";
import CvSheet from "./CvSheet";
import "./Preview.css";

export default function PreviewPane({
  personal,
  sections,
  selectedFont,
  selectedSize,
}) {
  return (
    <section className="preview-pane">
      <CvSheet
        personal={personal}
        sections={sections}
        selectedFont={selectedFont}
        selectedSize={selectedSize}
      />
    </section>
  );
}
