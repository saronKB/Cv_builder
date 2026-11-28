import React, { useRef, useState, useLayoutEffect } from "react";

const formatUrl = (url) => {
  if (!url) return "";
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const Icons = {
  email: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="cv-icon"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  phone: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="cv-icon"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  location: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="cv-icon"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="cv-icon">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="cv-icon">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
};

// Preserves the user's exact paragraphs: only creates a new line when the user presses Enter (\n)
const splitIntoMeasurableLines = (text) => {
  if (!text) return [];
  return text.split("\n");
};

export default function CvSheet({
  personal,
  sections,
  selectedFont,
  selectedSize,
}) {
  const measureRef = useRef(null);
  const [pages, setPages] = useState([[]]);
  const githubValue = personal.github || personal.website;
  const enabledSections = sections.filter((sec) => sec.enabled);

  // Break sections and entries into atomic blocks (Section Title, Entry Header, and individual user paragraphs)
  const blocks = [];

  enabledSections.forEach((sec) => {
    blocks.push({
      key: `${sec.id}-title`,
      type: "section-title",
      sectionId: sec.id,
      title: sec.title,
    });

    if (sec.type === "text") {
      const lines = splitIntoMeasurableLines(sec.content);
      lines.forEach((line, lIdx) => {
        blocks.push({
          key: `${sec.id}-line-${lIdx}`,
          type: "text-line",
          sectionId: sec.id,
          text: line,
          isFirstLine: lIdx === 0,
        });
      });
    } else if (sec.items && sec.items.length > 0) {
      sec.items.forEach((item, itemIdx) => {
        blocks.push({
          key: `${sec.id}-${item.id}-header`,
          type: "entry-header",
          sectionId: sec.id,
          isFirstItem: itemIdx === 0,
          heading: item.heading,
          subheading: item.subheading,
          date: item.date,
        });

        const descLines = splitIntoMeasurableLines(item.description);
        descLines.forEach((line, lIdx) => {
          blocks.push({
            key: `${sec.id}-${item.id}-desc-${lIdx}`,
            type: "entry-desc-line",
            sectionId: sec.id,
            text: line,
            isFirstLine: lIdx === 0,
          });
        });
      });
    }
  });

  useLayoutEffect(() => {
    const container = measureRef.current;
    if (!container) return;

    const pageInnerHeight =
      container.querySelector(".measure-page-limit")?.offsetHeight || 960;
    const headerEl = container.querySelector(".measure-header");
    const headerHeight = headerEl ? headerEl.offsetHeight + 16 : 0;

    const blockEls = Array.from(container.querySelectorAll(".measure-block"));
    const paginated = [[]];
    let currentHeight = headerHeight;

    blockEls.forEach((el, index) => {
      const block = blocks[index];
      const blockHeight = el.offsetHeight;

      // Prevent orphaned section titles or entry headers at the very bottom of a page
      const nextBlockHeight = blockEls[index + 1]?.offsetHeight || 0;
      const isHeaderBlock =
        block.type === "section-title" || block.type === "entry-header";
      const requiredHeight = isHeaderBlock
        ? blockHeight + Math.min(nextBlockHeight, 40)
        : blockHeight;

      if (
        currentHeight + requiredHeight > pageInnerHeight &&
        paginated[paginated.length - 1].length > 0
      ) {
        paginated.push([block]);
        currentHeight = blockHeight;
      } else {
        paginated[paginated.length - 1].push(block);
        currentHeight += blockHeight;
      }
    });

    setPages(paginated);
  }, [personal, sections, selectedFont, selectedSize]);

  const renderHeader = () => (
    <header className="cv-header">
      <h1 className="cv-name">{personal.fullName || "YOUR NAME"}</h1>
      {personal.role && <p className="cv-role">{personal.role}</p>}

      <div className="cv-contact-list">
        {personal.email && (
          <a
            href={`mailto:${personal.email}`}
            className="cv-contact-item cv-link"
          >
            {Icons.email}
            <span>{personal.email}</span>
          </a>
        )}
        {personal.phone && (
          <a href={`tel:${personal.phone}`} className="cv-contact-item cv-link">
            {Icons.phone}
            <span>{personal.phone}</span>
          </a>
        )}
        {personal.location && (
          <span className="cv-contact-item">
            {Icons.location}
            <span>{personal.location}</span>
          </span>
        )}
        {githubValue && (
          <a
            href={formatUrl(githubValue)}
            target="_blank"
            rel="noopener noreferrer"
            className="cv-contact-item cv-link"
          >
            {Icons.github}
            <span>{githubValue}</span>
          </a>
        )}
        {personal.linkedin && (
          <a
            href={formatUrl(personal.linkedin)}
            target="_blank"
            rel="noopener noreferrer"
            className="cv-contact-item cv-link"
          >
            {Icons.linkedin}
            <span>{personal.linkedin}</span>
          </a>
        )}
      </div>
    </header>
  );

  const renderBlock = (block, isFirstOnPage) => {
    switch (block.type) {
      case "section-title":
        return (
          <h2
            key={block.key}
            className={`cv-section-title ${
              isFirstOnPage ? "first-on-page" : ""
            }`}
          >
            {block.title}
          </h2>
        );

      case "text-line":
        return (
          <p
            key={block.key}
            className={`cv-paragraph-line ${
              block.isFirstLine ? "first-line" : ""
            }`}
          >
            {block.text || "\u00A0"}
          </p>
        );

      case "entry-header":
        return (
          <div
            key={block.key}
            className={`cv-entry-top ${
              block.isFirstItem || isFirstOnPage ? "first-item" : "next-item"
            }`}
          >
            <div className="cv-entry-titles">
              <strong className="cv-entry-heading">{block.heading}</strong>
              {block.subheading && (
                <span className="cv-entry-sub"> — {block.subheading}</span>
              )}
            </div>
            <span className="cv-entry-date">{block.date}</span>
          </div>
        );

      case "entry-desc-line":
        return (
          <p
            key={block.key}
            className={`cv-entry-desc-line ${
              block.isFirstLine && !isFirstOnPage ? "first-desc-line" : ""
            }`}
          >
            {block.text || "\u00A0"}
          </p>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="cv-pages-wrapper"
      style={{
        "--cv-font": selectedFont,
        "--cv-size": selectedSize,
      }}
    >
      {/* Hidden offscreen measurer matching exact A4 width & typography */}
      <div
        className="a4-sheet measure-sandbox"
        ref={measureRef}
        aria-hidden="true"
      >
        <div className="measure-page-limit" />
        <div className="measure-header">{renderHeader()}</div>
        {blocks.map((block, idx) => (
          <div key={block.key} className="measure-block">
            {renderBlock(block, idx === 0)}
          </div>
        ))}
      </div>

      {/* Visible Stacked A4 Pages */}
      {pages.map((pageBlocks, pageIndex) => (
        <div key={pageIndex} className="a4-sheet">
          {pageIndex === 0 && renderHeader()}

          <div className="cv-body">
            {pageBlocks.map((block, idx) => renderBlock(block, idx === 0))}
          </div>

          {pages.length > 1 && (
            <div className="cv-page-number">
              Page {pageIndex + 1} of {pages.length}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
