import TechnologyEditor from "../components/TechnologyEditor";
import Head from "next/head";
import { useState } from "react";

const empty = {
  title: "",
  label: "",
  description: "",
  image: "",
  alt: "",
  tools: [],
  live: "",
  source: "",
  accent: "violet",
  category: "web",
};
const fields = {
  title: "Project title",
  label: "Category badge",
  description: "Description",
  image: "Image URL or /images/filename.webp",
  alt: "Image description",
  tools: "Technologies, separated by commas",
  source: "Source URL",
  live: "Demo URL (optional)",
};
const primary =
  "rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-3 text-white font-semibold disabled:opacity-50";
const input =
  "block w-full rounded-lg border border-zinc-300 px-3 py-2 mt-1 font-normal text-zinc-900 focus:outline-violet-500";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState(null);
  const [message, report] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, select] = useState(0);
  const projects = data?.projects;
  const current = projects?.[selected];

  async function submit(event, techOnly = false) {
    event.preventDefault();
    setBusy(true);
    report("");
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + password,
        },
        body: JSON.stringify(
          techOnly
            ? { action: "publishTechnologies", revision: data.revision, technologies: data.technologies }
            : data
            ? {
                ...data,
                action: "publish",
                projects: projects.map((p) => ({
                  ...p,
                  tools:
                    typeof p.tools === "string"
                      ? p.tools
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean)
                      : p.tools,
                })),
              }
            : { action: "load" },
        ),
      });
      const result = await response.json();
      if (!response.ok) {
        if (Number.isInteger(result.projectIndex)) {
          select(result.projectIndex);
          requestAnimationFrame(() => {
            const field = document.getElementById("project-" + result.field);
            field?.scrollIntoView({ block: "center" });
            field?.focus({ preventScroll: true });
          });
        }
        return report(result.error || "Request failed.");
      }
      setData(techOnly ? { ...data, revision: result.revision } : result);
      if (data) {
        report(techOnly
          ? "Technologies published. Project edits remain in this tab only."
          : "Published revision " + result.revision + " to your portfolio.");
        if (window.BroadcastChannel) {
          const channel = new BroadcastChannel("portfolio-published");
          channel.postMessage(result.revision);
          channel.close();
        }
      } else {
        report(result.revision ? "Published revision " + result.revision : "Showing defaults. No changes published yet.");
      }
    } catch {
      report("Request failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  function change(list, index = selected) {
    setData({ ...data, projects: list });
    select(index);
    report("Unpublished changes");
  }
  function edit(key, value) {
    change(
      projects.map((p, i) => (i === selected ? { ...p, [key]: value } : p)),
    );
  }
  function move(offset) {
    const list = [...projects];
    list.splice(selected, 1);
    list.splice(selected + offset, 0, current);
    change(list, selected + offset);
  }

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 font-outfit px-5 py-10">
      <Head>
        <title>Portfolio admin</title>
        <meta name="robots" content="noindex" />
      </Head>
      <form
        onSubmit={submit}
        className={
          data
            ? "max-w-5xl mx-auto"
            : "max-w-sm mx-auto mt-24 bg-white rounded-2xl shadow-lg p-7"
        }
      >
        <fieldset disabled={busy}>
          <div className="flex justify-between items-center gap-4 mb-6">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="text-violet-700 font-semibold"
            >
              Hiten Prasad / Portfolio
            </a>
            {data && (
              <button type="button" onClick={() => location.reload()}>
                Sign out
              </button>
            )}
          </div>
          <h1 className="text-3xl font-bold mb-5">
            {data ? "Featured projects" : "Admin sign in"}
          </h1>
          {!data ? (
            <>
              <label>
                Password
                <input
                  className={input}
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button className={primary + " mt-5 w-full"}>
                {busy ? "Connecting..." : "Sign in"}
              </button>
            </>
          ) : (
            <>
              <div className="grid md:grid-cols-[260px_1fr] gap-6">
                <aside className="space-y-2">
                  {projects.map((p, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => select(i)}
                      className={
                        "flex items-center gap-3 rounded-xl p-3 w-full text-left " +
                        (selected === i
                          ? "bg-violet-100 text-violet-900"
                          : "bg-white")
                      }
                    >
                      <span className="font-mono text-xs">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">{p.title || "Untitled"}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="p-3 text-violet-700 font-semibold"
                    onClick={() =>
                      change([...projects, empty], projects.length)
                    }
                  >
                    + Add project
                  </button>
                </aside>
                {current && (
                  <section className="bg-white rounded-2xl border p-6 grid sm:grid-cols-2 gap-4">
                    {Object.entries(fields).map(([key, label]) => {
                      const attrs = {
                        className: input,
                        id: "project-" + key,
                        required: !["live", "tools"].includes(key),
                        maxLength: 1000,
                        value: Array.isArray(current[key])
                          ? current[key].join(", ")
                          : current[key] || "",
                        onChange: (e) => edit(key, e.target.value),
                      };
                      return (
                        <label
                          key={key}
                          className={
                            "text-sm font-medium " +
                            (["description", "tools"].includes(key)
                              ? "sm:col-span-2"
                              : "")
                          }
                        >
                          {label}
                          {key === "description" ? (
                            <textarea rows={4} {...attrs} />
                          ) : (
                            <input
                              type={
                                ["source", "live"].includes(key)
                                  ? "url"
                                  : "text"
                              }
                              {...attrs}
                            />
                          )}
                        </label>
                      );
                    })}
                    <label>
                      Accent
                      <select id="project-accent"
                        className={input}
                        value={current.accent}
                        onChange={(e) => edit("accent", e.target.value)}
                      >
                        {["violet", "blue", "teal", "pink"].map((color) => (
                          <option key={color}>{color}</option>
                        ))}
                      </select>
                    </label>
                    <label className="self-center">
                      <input
                        type="checkbox"
                        checked={!!current.screenshot}
                        onChange={(e) => edit("screenshot", e.target.checked)}
                      />{" "}
                      Browser frame
                    </label>
                    <div className="sm:col-span-2 flex gap-4 text-sm border-t pt-4">
                      <button
                        type="button"
                        className="disabled:opacity-30"
                        disabled={!selected}
                        onClick={() => move(-1)}
                      >
                        Move up
                      </button>
                      <button
                        type="button"
                        className="disabled:opacity-30"
                        disabled={selected === projects.length - 1}
                        onClick={() => move(1)}
                      >
                        Move down
                      </button>
                      <button
                        type="button"
                        className="ml-auto text-red-700"
                        onClick={() => {
                          if (confirm("Remove this project from the list?"))
                            change(
                              projects.filter((_, i) => i !== selected),
                              0,
                            );
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </section>
                )}
              </div>
              <TechnologyEditor rows={data.technologies} onChange={technologies => {
                setData({ ...data, technologies });
                report("Unpublished changes");
              }} />
              <div className="sticky bottom-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t bg-zinc-50 py-4">
                <p role="status" className="flex-1 text-sm font-medium">{message}</p>
                <button type="button" onClick={event => submit(event, true)}
                  className="rounded-xl border border-violet-600 px-4 py-3 font-semibold text-violet-700">
                  Publish technologies only
                </button>
                <button type="submit" className={primary}>
                  {busy ? "Saving..." : "Publish all changes"}
                </button>
              </div>
            </>
          )}
          {!data && <p role="status" className="mt-3 text-sm font-medium">{message}</p>}
        </fieldset>
      </form>
    </main>
  );
}
