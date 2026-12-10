"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  ContactMessage,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillIconKey,
  SkillItem,
} from "@/data/portfolio";
import {
  deleteMessageAction,
  logoutAdminAction,
  savePortfolioAction,
  toggleMessageReadAction,
} from "@/app/actions/portfolio-actions";
import { CheckIcon, CloseIcon, SkillIcon } from "@/components/shared/Icons";
import "./Admin.css";

type AdminTab =
  | "overview"
  | "projects"
  | "skills"
  | "profile"
  | "resume"
  | "inbox";

const PROJECT_CATEGORIES: Exclude<ProjectCategory, "All">[] = [
  "AI & ML",
  "Full-Stack",
  "Flutter & Apps",
  "Data Analysis",
];

const SKILL_CATEGORIES: Exclude<SkillCategory, "All">[] = [
  "AI & ML",
  "Flutter & Web",
  "Backend & DB",
  "Data & BI",
];

const SKILL_ICON_KEYS: SkillIconKey[] = [
  "flutter",
  "dart",
  "bloc",
  "python",
  "pytorch",
  "opencv",
  "mediapipe",
  "llm",
  "fastapi",
  "nodejs",
  "react",
  "nextjs",
  "javascript",
  "htmlcss",
  "postgresql",
  "mysql",
  "sqlite",
  "docker",
  "pandas",
  "powerbi",
];

interface AdminDashboardProps {
  initialData: PortfolioData;
  initialMessages: ContactMessage[];
}

export const AdminDashboard = ({
  initialData,
  initialMessages,
}: AdminDashboardProps) => {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [draft, setDraft] = useState<PortfolioData>(initialData);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initialData.projects[0]?.id ?? null
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  const updateDraft = (updater: (prev: PortfolioData) => PortfolioData) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
    setStatusMsg(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    const result = await savePortfolioAction(draft);
    setSaving(false);

    if (!result.ok) {
      setStatusMsg({
        type: "error",
        text: result.error ?? "Failed to save changes.",
      });
      return;
    }

    setDirty(false);
    setStatusMsg({
      type: "ok",
      text: "Saved! Live portfolio pages updated immediately.",
    });
    router.refresh();
  };

  const handleDiscard = () => {
    setDraft(initialData);
    setDirty(false);
    setStatusMsg(null);
  };

  const handleExportJson = () => {
    const blob = new Blob([`${JSON.stringify(draft, null, 2)}\n`], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioData;
      if (!parsed.profile || !Array.isArray(parsed.projects)) {
        throw new Error("Invalid portfolio.json structure.");
      }
      setDraft(parsed);
      setSelectedProjectId(parsed.projects[0]?.id ?? null);
      setDirty(true);
      setStatusMsg({
        type: "ok",
        text: "Imported JSON into draft. Click Save Changes to publish.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Could not parse JSON.",
      });
    } finally {
      e.target.value = "";
    }
  };

  const uploadFile = async (
    file: File,
    kind: "image" | "cv" = "image"
  ): Promise<string | null> => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", kind);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Upload failed.");
      }
      return data.url;
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "File upload failed.",
      });
      return null;
    } finally {
      setUploading(false);
    }
  };

  const selectedProject =
    draft.projects.find((p) => p.id === selectedProjectId) ?? null;

  const updateSelectedProject = (patch: Partial<ProjectItem>) => {
    if (!selectedProject) return;
    updateDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === selectedProject.id ? { ...p, ...patch } : p
      ),
    }));
  };

  const handleAddProject = () => {
    const newId = `project-${Date.now()}`;
    const created: ProjectItem = {
      id: newId,
      title: "New Project",
      shortDescription: "Short summary of what this project solves.",
      fullDescription:
        "Detailed explanation of architecture, features, and outcomes.",
      category: "Full-Stack",
      image: "/images/1.jpg",
      gallery: [],
      badge: "New Build",
      tech: ["Next.js", "TypeScript"],
      highlights: ["Key technical achievement or feature."],
      featured: false,
    };
    updateDraft((prev) => ({
      ...prev,
      projects: [created, ...prev.projects],
    }));
    setSelectedProjectId(newId);
    setTab("projects");
  };

  const handleDeleteProject = (id: string) => {
    updateDraft((prev) => {
      const next = prev.projects.filter((p) => p.id !== id);
      if (selectedProjectId === id) {
        setSelectedProjectId(next[0]?.id ?? null);
      }
      return { ...prev, projects: next };
    });
  };

  const handleMoveProject = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= draft.projects.length) return;
    updateDraft((prev) => {
      const next = [...prev.projects];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return { ...prev, projects: next };
    });
  };

  const handleAddSkill = () => {
    const newSkill: SkillItem = {
      id: `skill-${Date.now()}`,
      name: "New Skill",
      category: "AI & ML",
      iconKey: "python",
      featured: false,
      level: "Core Skill",
    };
    updateDraft((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="page-shell admin-shell">
      <div className="admin-header">
        <div>
          <span className="admin-eyebrow">Portfolio CMS &amp; Analytics</span>
          <h1 className="admin-title">Control Dashboard</h1>
        </div>

        <div className="admin-header-actions">
          <Link href="/" className="black-btn" target="_blank">
            View Live Site
          </Link>
          <button
            type="button"
            className="admin-logout-btn"
            onClick={async () => {
              await logoutAdminAction();
              router.refresh();
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {(dirty || statusMsg) && (
        <div
          className={`admin-save-bar cosmic-card ${
            statusMsg?.type === "error" ? "admin-save-bar--error" : ""
          }`}
        >
          <div className="admin-save-bar__info">
            {statusMsg ? (
              <span>{statusMsg.text}</span>
            ) : (
              <span>You have unsaved edits in your draft.</span>
            )}
          </div>
          <div className="admin-save-bar__btns">
            {dirty && (
              <>
                <button
                  type="button"
                  onClick={handleDiscard}
                  className="admin-btn-muted"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="gradient-btn"
                >
                  {saving ? "Saving..." : "Save & Publish"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <nav className="admin-tabs" aria-label="Dashboard sections">
        {(
          [
            ["overview", "Overview"],
            ["projects", `Projects (${draft.projects.length})`],
            ["skills", `Skills (${draft.skills.length})`],
            ["profile", "Profile & Hero"],
            ["resume", "About & Resume"],
            ["inbox", `Inbox (${unreadCount} new)`],
          ] as [AdminTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`admin-tab ${tab === key ? "admin-tab--active" : ""}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* OVERVIEW TAB */}
      {tab === "overview" && (
        <div className="admin-section">
          <div className="admin-stats-grid">
            <div className="admin-stat-card cosmic-card">
              <span>Total Projects</span>
              <strong>{draft.projects.length}</strong>
              <small>
                {draft.projects.filter((p) => p.featured).length} featured on
                Home
              </small>
            </div>
            <div className="admin-stat-card cosmic-card">
              <span>Skills Listed</span>
              <strong>{draft.skills.length}</strong>
              <small>
                {draft.skills.filter((s) => s.featured).length} highlighted ★
              </small>
            </div>
            <div className="admin-stat-card cosmic-card">
              <span>Engineering Tracks</span>
              <strong>{draft.focusTimeline.length}</strong>
              <small>{draft.pillars.length} About pillars</small>
            </div>
            <div className="admin-stat-card cosmic-card">
              <span>Contact Inbox</span>
              <strong>{messages.length}</strong>
              <small>{unreadCount} unread messages</small>
            </div>
          </div>

          <div className="admin-two-col">
            <div className="admin-panel cosmic-card">
              <h2>Quick Actions</h2>
              <p className="admin-muted">
                Jump straight to editing projects, updating availability, or
                inspecting live pages.
              </p>
              <div className="admin-btn-row">
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="gradient-btn"
                >
                  + Add New Project
                </button>
                <button
                  type="button"
                  onClick={() => setTab("skills")}
                  className="black-btn"
                >
                  Manage Skills
                </button>
                <button
                  type="button"
                  onClick={() => setTab("inbox")}
                  className="black-btn"
                >
                  Open Inbox ({unreadCount})
                </button>
              </div>
            </div>

            <div className="admin-panel cosmic-card">
              <h2>Backup &amp; Portable JSON</h2>
              <p className="admin-muted">
                Edits save directly to <code>src/data/portfolio.json</code>.
                You can also export a backup or import an updated JSON file
                anytime.
              </p>
              <div className="admin-btn-row">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="black-btn"
                >
                  Export portfolio.json
                </button>
                <label className="black-btn admin-file-btn">
                  Import JSON
                  <input
                    type="file"
                    accept="application/json"
                    onChange={handleImportJson}
                    hidden
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PROJECTS TAB */}
      {tab === "projects" && (
        <div className="admin-projects-layout">
          <aside className="admin-panel cosmic-card admin-projects-list">
            <div className="admin-panel-head">
              <h2>All Projects</h2>
              <button
                type="button"
                onClick={handleAddProject}
                className="admin-small-primary"
              >
                + Add
              </button>
            </div>

            <div className="admin-list-items">
              {draft.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className={`admin-list-item ${
                    selectedProject?.id === proj.id
                      ? "admin-list-item--active"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    className="admin-list-item__main"
                    onClick={() => setSelectedProjectId(proj.id)}
                  >
                    <div className="admin-list-item__thumb">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        sizes="64px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div className="admin-list-item__meta">
                      <strong>{proj.title}</strong>
                      <span>
                        {proj.category}
                        {proj.featured ? " · ★ Home" : ""}
                      </span>
                    </div>
                  </button>

                  <div className="admin-list-item__controls">
                    <button
                      type="button"
                      onClick={() => handleMoveProject(idx, -1)}
                      disabled={idx === 0}
                      title="Move up"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveProject(idx, 1)}
                      disabled={idx === draft.projects.length - 1}
                      title="Move down"
                    >
                      ↓
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {selectedProject && (
            <div className="admin-panel cosmic-card admin-project-editor">
              <div className="admin-panel-head">
                <h2>Edit: {selectedProject.title}</h2>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(selectedProject.id)}
                  className="admin-danger-btn"
                >
                  Delete Project
                </button>
              </div>

              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Project Title</span>
                  <input
                    type="text"
                    value={selectedProject.title}
                    onChange={(e) =>
                      updateSelectedProject({ title: e.target.value })
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>Category</span>
                  <select
                    value={selectedProject.category}
                    onChange={(e) =>
                      updateSelectedProject({
                        category: e.target.value as Exclude<
                          ProjectCategory,
                          "All"
                        >,
                      })
                    }
                  >
                    {PROJECT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="admin-field">
                  <span>Badge (Top Window Label)</span>
                  <input
                    type="text"
                    value={selectedProject.badge}
                    onChange={(e) =>
                      updateSelectedProject({ badge: e.target.value })
                    }
                  />
                </label>

                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedProject.featured)}
                    onChange={(e) =>
                      updateSelectedProject({ featured: e.target.checked })
                    }
                  />
                  <span>★ Featured on Home Page</span>
                </label>
              </div>

              <label className="admin-field">
                <span>Short Description (Card)</span>
                <textarea
                  rows={2}
                  value={selectedProject.shortDescription}
                  onChange={(e) =>
                    updateSelectedProject({ shortDescription: e.target.value })
                  }
                />
              </label>

              <label className="admin-field">
                <span>Full Description (Case Study Modal)</span>
                <textarea
                  rows={3}
                  value={selectedProject.fullDescription}
                  onChange={(e) =>
                    updateSelectedProject({ fullDescription: e.target.value })
                  }
                />
              </label>

              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Tech Stack (comma separated)</span>
                  <input
                    type="text"
                    value={selectedProject.tech.join(", ")}
                    onChange={(e) =>
                      updateSelectedProject({
                        tech: e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>GitHub URL (optional)</span>
                  <input
                    type="url"
                    value={selectedProject.githubUrl ?? ""}
                    onChange={(e) =>
                      updateSelectedProject({
                        githubUrl: e.target.value || undefined,
                      })
                    }
                    placeholder="https://github.com/..."
                  />
                </label>

                <label className="admin-field">
                  <span>Live Demo URL (optional)</span>
                  <input
                    type="url"
                    value={selectedProject.liveUrl ?? ""}
                    onChange={(e) =>
                      updateSelectedProject({
                        liveUrl: e.target.value || undefined,
                      })
                    }
                    placeholder="https://..."
                  />
                </label>
              </div>

              <label className="admin-field">
                <span>Key Highlights (one per line)</span>
                <textarea
                  rows={4}
                  value={selectedProject.highlights.join("\n")}
                  onChange={(e) =>
                    updateSelectedProject({
                      highlights: e.target.value
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </label>

              {/* Cover Thumbnail */}
              <div className="admin-media-box">
                <div className="admin-panel-head">
                  <h3>Card Cover Image</h3>
                  <label className="admin-small-primary admin-file-btn">
                    {uploading ? "Uploading..." : "Upload Cover"}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      hidden
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        e.target.value = "";
                        if (!f) return;
                        const url = await uploadFile(f, "image");
                        if (url) updateSelectedProject({ image: url });
                      }}
                    />
                  </label>
                </div>

                <div className="admin-cover-row">
                  <div className="admin-cover-preview">
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      fill
                      sizes="220px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <label className="admin-field" style={{ flex: 1 }}>
                    <span>Image Path / URL</span>
                    <input
                      type="text"
                      value={selectedProject.image}
                      onChange={(e) =>
                        updateSelectedProject({ image: e.target.value })
                      }
                    />
                  </label>
                </div>
              </div>

              {/* Gallery Screenshots */}
              <div className="admin-media-box">
                <div className="admin-panel-head">
                  <h3>
                    Case Study Gallery Screens (
                    {selectedProject.gallery?.length ?? 0})
                  </h3>
                  <label className="admin-small-primary admin-file-btn">
                    {uploading ? "Uploading..." : "+ Upload Screen"}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      hidden
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        e.target.value = "";
                        if (!f) return;
                        const url = await uploadFile(f, "image");
                        if (url) {
                          updateSelectedProject({
                            gallery: [
                              ...(selectedProject.gallery ?? []),
                              { src: url, caption: f.name.replace(/\.[^.]+$/, "") },
                            ],
                          });
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="admin-gallery-list">
                  {(selectedProject.gallery ?? []).map((screen, sIdx) => (
                    <div key={`${screen.src}-${sIdx}`} className="admin-gallery-item">
                      <div className="admin-gallery-thumb">
                        <Image
                          src={screen.src}
                          alt={screen.caption}
                          fill
                          sizes="96px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <input
                        type="text"
                        value={screen.caption}
                        placeholder="Screen caption..."
                        onChange={(e) => {
                          const next = [...(selectedProject.gallery ?? [])];
                          next[sIdx] = { ...screen, caption: e.target.value };
                          updateSelectedProject({ gallery: next });
                        }}
                      />
                      <button
                        type="button"
                        aria-label="Remove screen"
                        className="admin-icon-danger"
                        onClick={() => {
                          const next = (selectedProject.gallery ?? []).filter(
                            (_, i) => i !== sIdx
                          );
                          updateSelectedProject({ gallery: next });
                        }}
                      >
                        <CloseIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SKILLS TAB */}
      {tab === "skills" && (
        <div className="admin-section">
          <div className="admin-panel cosmic-card">
            <div className="admin-panel-head">
              <h2>Skills Grid</h2>
              <button
                type="button"
                onClick={handleAddSkill}
                className="gradient-btn"
              >
                + Add Skill
              </button>
            </div>

            <div className="admin-skills-list">
              {draft.skills.map((skill, idx) => (
                <div key={skill.id} className="admin-skill-row">
                  <span className="admin-skill-preview">
                    <SkillIcon iconKey={skill.iconKey} size={22} />
                  </span>

                  <input
                    type="text"
                    value={skill.name}
                    aria-label="Skill name"
                    onChange={(e) => {
                      const next = [...draft.skills];
                      next[idx] = { ...skill, name: e.target.value };
                      updateDraft((prev) => ({ ...prev, skills: next }));
                    }}
                  />

                  <select
                    value={skill.category}
                    aria-label="Skill category"
                    onChange={(e) => {
                      const next = [...draft.skills];
                      next[idx] = {
                        ...skill,
                        category: e.target.value as Exclude<
                          SkillCategory,
                          "All"
                        >,
                      };
                      updateDraft((prev) => ({ ...prev, skills: next }));
                    }}
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>

                  <select
                    value={skill.iconKey}
                    aria-label="Skill icon"
                    onChange={(e) => {
                      const next = [...draft.skills];
                      next[idx] = {
                        ...skill,
                        iconKey: e.target.value as SkillIconKey,
                      };
                      updateDraft((prev) => ({ ...prev, skills: next }));
                    }}
                  >
                    {SKILL_ICON_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {key}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={skill.level}
                    aria-label="Skill subtitle"
                    onChange={(e) => {
                      const next = [...draft.skills];
                      next[idx] = { ...skill, level: e.target.value };
                      updateDraft((prev) => ({ ...prev, skills: next }));
                    }}
                  />

                  <label className="admin-checkbox-compact" title="Highlight ★">
                    <input
                      type="checkbox"
                      checked={Boolean(skill.featured)}
                      onChange={(e) => {
                        const next = [...draft.skills];
                        next[idx] = { ...skill, featured: e.target.checked };
                        updateDraft((prev) => ({ ...prev, skills: next }));
                      }}
                    />
                    <span>★</span>
                  </label>

                  <button
                    type="button"
                    className="admin-icon-danger"
                    aria-label={`Remove ${skill.name}`}
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        skills: prev.skills.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PROFILE & HERO TAB */}
      {tab === "profile" && (
        <div className="admin-panel cosmic-card">
          <h2>Profile, Hero &amp; Contact Info</h2>
          <div className="admin-form-grid">
            <label className="admin-field">
              <span>Logo Brand</span>
              <input
                type="text"
                value={draft.profile.brand}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, brand: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>First Name</span>
              <input
                type="text"
                value={draft.profile.firstName}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      firstName: e.target.value,
                      fullName: `${e.target.value} ${prev.profile.lastName}`.trim(),
                    },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>Last Name</span>
              <input
                type="text"
                value={draft.profile.lastName}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      lastName: e.target.value,
                      fullName: `${prev.profile.firstName} ${e.target.value}`.trim(),
                    },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>Role / Title</span>
              <input
                type="text"
                value={draft.profile.role}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, role: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>Availability Badge</span>
              <input
                type="text"
                value={draft.profile.availability}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, availability: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>Location</span>
              <input
                type="text"
                value={draft.profile.location}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, location: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>Email</span>
              <input
                type="email"
                value={draft.profile.email}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, email: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>Phone</span>
              <input
                type="text"
                value={draft.profile.phone}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, phone: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>GitHub URL</span>
              <input
                type="url"
                value={draft.profile.github}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, github: e.target.value },
                  }))
                }
              />
            </label>
            <label className="admin-field">
              <span>LinkedIn URL</span>
              <input
                type="url"
                value={draft.profile.linkedin}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, linkedin: e.target.value },
                  }))
                }
              />
            </label>
          </div>

          <label className="admin-field">
            <span>Hero Bio / Headline</span>
            <textarea
              rows={3}
              value={draft.profile.headline}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, headline: e.target.value },
                }))
              }
            />
          </label>

          <label className="admin-field">
            <span>About Page Intro</span>
            <textarea
              rows={3}
              value={draft.profile.aboutIntro}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, aboutIntro: e.target.value },
                }))
              }
            />
          </label>

          <div className="admin-media-box">
            <div className="admin-panel-head">
              <h3>Real CV / Resume PDF</h3>
              <label className="admin-small-primary admin-file-btn">
                {uploading ? "Uploading..." : "Upload CV (.pdf)"}
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  disabled={uploading}
                  hidden
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (!f) return;
                    const url = await uploadFile(f, "cv");
                    if (url) {
                      updateDraft((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, cvUrl: url },
                      }));
                      setStatusMsg({
                        type: "ok",
                        text: "CV PDF uploaded! Click Save & Publish to activate Download CV.",
                      });
                    }
                  }}
                />
              </label>
            </div>
            {draft.profile.cvUrl ? (
              <div className="admin-btn-row">
                <a
                  href={draft.profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="black-btn"
                >
                  Preview Uploaded CV
                </a>
                <button
                  type="button"
                  className="admin-danger-btn"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, cvUrl: undefined },
                    }))
                  }
                >
                  Remove CV PDF
                </button>
              </div>
            ) : (
              <p className="admin-muted">
                No PDF CV uploaded yet. Until you upload one, Download CV links
                to the interactive /resume page.
              </p>
            )}
          </div>

          <h3>Hero Stats</h3>
          <div className="admin-stats-edit-grid">
            {draft.profile.stats.map((st, idx) => (
              <div key={idx} className="admin-stat-edit-item">
                <input
                  type="text"
                  value={st.value}
                  placeholder="Value (e.g. 8+)"
                  onChange={(e) => {
                    const next = [...draft.profile.stats];
                    next[idx] = { ...st, value: e.target.value };
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, stats: next },
                    }));
                  }}
                />
                <input
                  type="text"
                  value={st.label}
                  placeholder="Label"
                  onChange={(e) => {
                    const next = [...draft.profile.stats];
                    next[idx] = { ...st, label: e.target.value };
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, stats: next },
                    }));
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABOUT & RESUME TAB */}
      {tab === "resume" && (
        <div className="admin-section">
          <div className="admin-panel cosmic-card">
            <div className="admin-panel-head">
              <h2>Engineering Tracks (Resume)</h2>
              <button
                type="button"
                className="admin-small-primary"
                onClick={() =>
                  updateDraft((prev) => ({
                    ...prev,
                    focusTimeline: [
                      ...prev.focusTimeline,
                      {
                        id: `track-${Date.now()}`,
                        period: "New Role / Track",
                        title: "Title",
                        organization: "Organization",
                        location: "Location",
                        description: "Description...",
                        tags: ["Tag"],
                      },
                    ],
                  }))
                }
              >
                + Add Track
              </button>
            </div>

            {draft.focusTimeline.map((item, idx) => (
              <div key={item.id} className="admin-subcard">
                <div className="admin-form-grid">
                  <label className="admin-field">
                    <span>Period / Label</span>
                    <input
                      type="text"
                      value={item.period}
                      onChange={(e) => {
                        const next = [...draft.focusTimeline];
                        next[idx] = { ...item, period: e.target.value };
                        updateDraft((prev) => ({
                          ...prev,
                          focusTimeline: next,
                        }));
                      }}
                    />
                  </label>
                  <label className="admin-field">
                    <span>Title</span>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...draft.focusTimeline];
                        next[idx] = { ...item, title: e.target.value };
                        updateDraft((prev) => ({
                          ...prev,
                          focusTimeline: next,
                        }));
                      }}
                    />
                  </label>
                  <label className="admin-field">
                    <span>Organization</span>
                    <input
                      type="text"
                      value={item.organization}
                      onChange={(e) => {
                        const next = [...draft.focusTimeline];
                        next[idx] = { ...item, organization: e.target.value };
                        updateDraft((prev) => ({
                          ...prev,
                          focusTimeline: next,
                        }));
                      }}
                    />
                  </label>
                  <label className="admin-field">
                    <span>Tags (comma separated)</span>
                    <input
                      type="text"
                      value={item.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...draft.focusTimeline];
                        next[idx] = {
                          ...item,
                          tags: e.target.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean),
                        };
                        updateDraft((prev) => ({
                          ...prev,
                          focusTimeline: next,
                        }));
                      }}
                    />
                  </label>
                </div>
                <label className="admin-field">
                  <span>Description</span>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const next = [...draft.focusTimeline];
                      next[idx] = { ...item, description: e.target.value };
                      updateDraft((prev) => ({
                        ...prev,
                        focusTimeline: next,
                      }));
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="admin-danger-btn"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      focusTimeline: prev.focusTimeline.filter(
                        (_, i) => i !== idx
                      ),
                    }))
                  }
                >
                  Remove Track
                </button>
              </div>
            ))}
          </div>

          <div className="admin-panel cosmic-card">
            <h2>Education (Resume)</h2>
            {draft.educationTimeline.map((edu, idx) => (
              <div key={edu.id} className="admin-subcard">
                <div className="admin-form-grid">
                  <label className="admin-field">
                    <span>Degree / Title</span>
                    <input
                      type="text"
                      value={edu.title}
                      onChange={(e) => {
                        const next = [...draft.educationTimeline];
                        next[idx] = { ...edu, title: e.target.value };
                        updateDraft((prev) => ({
                          ...prev,
                          educationTimeline: next,
                        }));
                      }}
                    />
                  </label>
                  <label className="admin-field">
                    <span>University / Organization</span>
                    <input
                      type="text"
                      value={edu.organization}
                      onChange={(e) => {
                        const next = [...draft.educationTimeline];
                        next[idx] = { ...edu, organization: e.target.value };
                        updateDraft((prev) => ({
                          ...prev,
                          educationTimeline: next,
                        }));
                      }}
                    />
                  </label>
                </div>
                <label className="admin-field">
                  <span>Description</span>
                  <textarea
                    rows={2}
                    value={edu.description}
                    onChange={(e) => {
                      const next = [...draft.educationTimeline];
                      next[idx] = { ...edu, description: e.target.value };
                      updateDraft((prev) => ({
                        ...prev,
                        educationTimeline: next,
                      }));
                    }}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INBOX TAB */}
      {tab === "inbox" && (
        <div className="admin-panel cosmic-card">
          <h2>Contact Form Messages ({messages.length})</h2>
          {messages.length === 0 ? (
            <p className="admin-muted">
              No messages yet. Any inquiry sent from the Contact page will
              appear here.
            </p>
          ) : (
            <div className="admin-inbox-list">
              {messages.map((msg) => (
                <article
                  key={msg.id}
                  className={`admin-msg-card ${
                    msg.read ? "" : "admin-msg-card--unread"
                  }`}
                >
                  <div className="admin-msg-head">
                    <div>
                      <strong>{msg.name}</strong>{" "}
                      <span className="admin-muted">({msg.email})</span>
                      <p className="admin-msg-subject">{msg.subject}</p>
                    </div>
                    <span className="admin-msg-date">
                      {msg.createdAt.slice(0, 10)}
                    </span>
                  </div>
                  <p className="admin-msg-body">{msg.message}</p>
                  <div className="admin-msg-actions">
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(
                        `Re: ${msg.subject}`
                      )}`}
                      className="admin-small-primary"
                    >
                      Reply by Email
                    </a>
                    <button
                      type="button"
                      className="admin-btn-muted"
                      onClick={async () => {
                        const nextRead = !msg.read;
                        await toggleMessageReadAction(msg.id, nextRead);
                        setMessages((prev) =>
                          prev.map((m) =>
                            m.id === msg.id ? { ...m, read: nextRead } : m
                          )
                        );
                      }}
                    >
                      <CheckIcon size={14} />
                      {msg.read ? "Mark Unread" : "Mark Read"}
                    </button>
                    <button
                      type="button"
                      className="admin-danger-btn"
                      onClick={async () => {
                        await deleteMessageAction(msg.id);
                        setMessages((prev) =>
                          prev.filter((m) => m.id !== msg.id)
                        );
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
