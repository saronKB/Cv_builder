import React from "react";

export default function SectionForm({
  section,
  onUpdateText,
  onUpdateItem,
  onAddItem,
  onRemoveItem,
}) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{section.title}</h3>
        {section.type === "list" && (
          <button
            type="button"
            className="btn-small"
            onClick={() => onAddItem(section.id)}
          >
            + Add Entry
          </button>
        )}
      </div>

      {section.type === "text" ? (
        <textarea
          rows="4"
          value={section.content}
          onChange={(e) => onUpdateText(section.id, e.target.value)}
          placeholder={`Write your ${section.title.toLowerCase()}...`}
        />
      ) : (
        section.items.map((item) => (
          <div key={item.id} className="entry-box">
            <div className="grid-2">
              <input
                placeholder="Heading (e.g., Job Title / Degree)"
                value={item.heading}
                onChange={(e) =>
                  onUpdateItem(section.id, item.id, "heading", e.target.value)
                }
              />
              <input
                placeholder="Subheading (e.g., Company / School)"
                value={item.subheading}
                onChange={(e) =>
                  onUpdateItem(
                    section.id,
                    item.id,
                    "subheading",
                    e.target.value
                  )
                }
              />
            </div>
            <input
              placeholder="Date Range (e.g., 2024 – Present)"
              value={item.date}
              onChange={(e) =>
                onUpdateItem(section.id, item.id, "date", e.target.value)
              }
            />
            <textarea
              rows="3"
              placeholder="Bullet points or description..."
              value={item.description}
              onChange={(e) =>
                onUpdateItem(section.id, item.id, "description", e.target.value)
              }
            />
            {section.items.length > 1 && (
              <button
                type="button"
                className="btn-remove"
                onClick={() => onRemoveItem(section.id, item.id)}
              >
                Remove Entry
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
