import { icons, iconPath, validIcon } from "../lib/technologies";

const field = "w-full rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm";

export default function TechnologyEditor({ rows, onChange }) {
  function update(index, transform) {
    const next = rows.map(row => [...row]);
    transform(next[index], next[1 - index]);
    onChange(next);
  }

  return (
    <section className="mt-12 border-t pt-8">
      <h2 className="text-2xl font-bold">Core technologies &amp; tools</h2>
      <p className="mt-1 mb-5 text-zinc-600">
        Edit the two scrolling rows in About. Empty rows are hidden.
      </p>
      <div className="grid lg:grid-cols-2 gap-5">
        {rows.map((row, index) => (
          <section key={index} className="rounded-2xl border bg-white p-5">
            <h3 className="font-semibold text-lg">Row {index + 1}</h3>
            {row.map(([icon, label], i) => {
              const custom = !icons.includes(icon);
              const replace = item => update(index, list => { list[i] = item; });
              function move(offset) {
                update(index, list => {
                  const [item] = list.splice(i, 1);
                  list.splice(i + offset, 0, item);
                });
              }
              return (
                <div key={i} className="border-b py-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 shrink-0">
                      {validIcon(icon) && <img src={iconPath(icon)} alt="" width="32" height="32" />}
                    </div>
                    <input className={field} aria-label="Technology name" placeholder="Name"
                      required maxLength={48} value={label}
                      onChange={e => replace([icon, e.target.value])} />
                    <select className={field} aria-label="Technology icon"
                      value={custom ? "" : icon}
                      onChange={e => replace([e.target.value, label])}>
                      {icons.map(name => <option key={name}>{name}</option>)}
                      <option value="">Custom image</option>
                    </select>
                  </div>
                  {custom && <input className={field} aria-label="Custom icon URL"
                    placeholder="https://... or /images/icon.svg" required maxLength={1000}
                    value={icon} onChange={e => replace([e.target.value, label])} />}
                  <div className="flex flex-wrap gap-3 text-sm text-violet-700">
                    <button type="button" className="disabled:opacity-30" disabled={!i} onClick={() => move(-1)}>Up</button>
                    <button type="button" className="disabled:opacity-30" disabled={i === row.length-1} onClick={() => move(1)}>Down</button>
                    <button type="button" disabled={rows[1-index].length >= 30}
                      onClick={() => update(index, (list, other) => other.push(...list.splice(i, 1)))}>
                      Move to row {2-index}
                    </button>
                    <button type="button" className="ml-auto text-red-700"
                      onClick={() => update(index, list => list.splice(i, 1))}>Remove</button>
                  </div>
                </div>
              );
            })}
            <button type="button" className="mt-4 text-violet-700 font-semibold disabled:opacity-40"
              disabled={row.length >= 30}
              onClick={() => update(index, list => list.push(["", ""]))}>
              + Add technology
            </button>
          </section>
        ))}
      </div>
    </section>
  );
}
