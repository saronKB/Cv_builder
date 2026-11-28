import React, { useState } from "react";

export default function TopicManager({
  sections,
  onToggleSection,
  onMoveSection,
  onAddCustomTopic,
  onDeleteCustomTopic,
}) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("list");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddCustomTopic(title, type);
    setTitle("");
  };

  return (
    <div className="topics-manager">
      <div className="card">
        <h3>Active & Available Topics</h3>
        <p className="hint">
          Select which sections appear on your CV and reorder their priority.
        </p>
        <ul className="topic-list">
          {sections.map((sec, idx) => (
            <li key={sec.id} className="topic-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={sec.enabled}
                  onChange={() => onToggleSection(sec.id)}
                />
                <span>{sec.title}</span>
              </label>

              <div className="reorder-btns">
                <button
                  type="button"
                  onClick={() => onMoveSection(idx, -1)}
                  disabled={idx === 0}
                  title="Move Up"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => onMoveSection(idx, 1)}
                  disabled={idx === sections.length - 1}
                  title="Move Down"
                >
                  ↓
                </button>
                {sec.id.startsWith("custom-") && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomTopic(sec.id)}
                    title="Delete Custom Topic"
                  >
                    ✕
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Create Custom Topic</h3>
        <p className="hint">
          Didn&apos;t find the section you need? Add Publications, Languages,
          Awards, Certifications, or Volunteer Work.
        </p>
        <form onSubmit={handleSubmit} className="custom-topic-form">
          <input
            type="text"
            placeholder="e.g., Certifications, Awards, Languages..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="list">Structured Entries (Title, Org, Date)</option>
            <option value="text">Simple Paragraph / Comma List</option>
          </select>
          <button type="submit" className="btn-primary full-width">
            + Add Topic to CV
          </button>
        </form>
      </div>
    </div>
  );
}
