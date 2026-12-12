export const rows = [
  [
    ["React", "React.js"],
    ["Javascript", "JavaScript"],
    ["Tailwindcss", "Tailwind CSS"],
    ["Html5", "HTML5"],
    ["Css", "CSS3"],
    ["vscode", "VS Code"],
  ],
  [
    ["Nodedotjs", "Node.js"],
    ["Express", "Express"],
    ["Mongodb", "MongoDB"],
    ["Git", "Git"],
    ["Github", "GitHub"],
    ["Vercel", "Vercel"],
    ["Claude", "Claude AI"],
  ],
];


export const icons = rows.flat().map(([icon]) => icon);

export function iconPath(icon) {
  if (!icons.includes(icon)) return icon;
  return icon === "vscode" ? "/images/vscode.png" : "/images/tech/" + icon + ".svg";
}

export function validIcon(icon) {
  return typeof icon === "string" && icon.length <= 1000 && (
    icons.includes(icon) || /^\/images\/(?:[\w-]+\/)*[\w-]+\.[\w]+$/.test(icon) ||
    (/^https:\/\//i.test(icon) && URL.canParse(icon))
  );
}

export function validRows(value) {
  return Array.isArray(value) && value.length === 2 && value.every(row =>
    Array.isArray(row) && row.length <= 30 && row.every(item =>
      Array.isArray(item) && item.length === 2 && validIcon(item[0]) &&
      typeof item[1] === "string" && item[1].trim() && item[1].length <= 48
    )
  );
}
