// Интерактивный эллипс: каноническое положение, центр в (0, 0)
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const aIn = document.getElementById("a");
const bIn = document.getElementById("b");
const tIn = document.getElementById("t");
const readout = document.getElementById("readout");

const fmt = (n) => (Math.round(n * 100) / 100).toString().replace(".", ",");

function draw() {
  const a = parseFloat(aIn.value);
  const b = parseFloat(bIn.value);
  const deg = parseFloat(tIn.value);

  document.getElementById("aVal").textContent = fmt(a);
  document.getElementById("bVal").textContent = fmt(b);
  document.getElementById("tVal").textContent = deg + "°";

  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const scale = Math.min((W / 2 - 40) / 10, (H / 2 - 30) / 10); // 10 = максимум полуоси

  const X = (x) => cx + x * scale;
  const Y = (y) => cy - y * scale;

  const horizontal = a >= b;
  const big = Math.max(a, b);
  const c = Math.sqrt(Math.abs(a * a - b * b));
  const e = c / big;
  const area = Math.PI * a * b;

  ctx.clearRect(0, 0, W, H);

  // сетка
  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;
  for (let i = -10; i <= 10; i++) {
    ctx.beginPath(); ctx.moveTo(X(i), 0); ctx.lineTo(X(i), H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, Y(i)); ctx.lineTo(W, Y(i)); ctx.stroke();
  }
  // оси
  ctx.strokeStyle = "#9ca3af";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();

  // большая окружность (пунктир)
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "#a5b4fc";
  ctx.beginPath(); ctx.arc(cx, cy, big * scale, 0, 2 * Math.PI); ctx.stroke();
  ctx.setLineDash([]);

  // эллипс
  ctx.beginPath();
  ctx.ellipse(cx, cy, a * scale, b * scale, 0, 0, 2 * Math.PI);
  ctx.fillStyle = "rgba(79, 70, 229, .10)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#4f46e5";
  ctx.stroke();

  // фокусы
  const f1 = horizontal ? { x: c, y: 0 } : { x: 0, y: c };
  const f2 = horizontal ? { x: -c, y: 0 } : { x: 0, y: -c };

  // точка P на эллипсе
  const th = (deg * Math.PI) / 180;
  const P = { x: a * Math.cos(th), y: b * Math.sin(th) };

  // нити от фокусов к P
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#f59e0b";
  [f1, f2].forEach((f) => {
    ctx.beginPath(); ctx.moveTo(X(f.x), Y(f.y)); ctx.lineTo(X(P.x), Y(P.y)); ctx.stroke();
  });

  const point = (p, color, label, dx = 8, dy = -8, r = 5) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), r, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = "#111827";
    ctx.font = "bold 15px Segoe UI, Arial";
    ctx.fillText(label, X(p.x) + dx, Y(p.y) + dy);
  };

  // вершины
  point({ x: a, y: 0 }, "#06b6d4", "A", 8, -8);
  point({ x: -a, y: 0 }, "#06b6d4", "A′", -24, -8);
  point({ x: 0, y: b }, "#06b6d4", "B", 8, -8);
  point({ x: 0, y: -b }, "#06b6d4", "B′", 8, 18);
  // фокусы
  point(f1, "#ef4444", "F₁", 8, 18);
  point(f2, "#ef4444", "F₂", -26, 18);
  // P
  point(P, "#f59e0b", "P", 10, -10, 7);
  point({ x: 0, y: 0 }, "#111827", "O", 6, 16, 3);

  // расстояния
  const d1 = Math.hypot(P.x - f1.x, P.y - f1.y);
  const d2 = Math.hypot(P.x - f2.x, P.y - f2.y);

  const axisName = horizontal ? "горизонтальная" : "вертикальная";
  const foci = horizontal
    ? `(±${fmt(c)}, 0)`
    : `(0, ±${fmt(c)})`;
  const dirx = horizontal
    ? `x = ±${fmt((a * a) / (c || 1))}`
    : `y = ±${fmt((b * b) / (c || 1))}`;

  readout.innerHTML =
    `Большая ось (${axisName}): <b>${fmt(2 * big)}</b><br>` +
    `Малая ось: <b>${fmt(2 * Math.min(a, b))}</b><br>` +
    `c = <b>${fmt(c)}</b>, фокусы: <b>${foci}</b><br>` +
    `Эксцентриситет e = c / ${horizontal ? "a" : "b"} = <b>${fmt(e)}</b><br>` +
    (c > 0 ? `Директрисы: <b>${dirx}</b><br>` : `Это окружность, директрис нет<br>`) +
    `Площадь S = πab = <b>${fmt(area)}</b><br>` +
    `PF₁ + PF₂ = ${fmt(d1)} + ${fmt(d2)} = <b>${fmt(d1 + d2)}</b> (= 2${horizontal ? "a" : "b"})`;
}

[aIn, bIn, tIn].forEach((el) => el.addEventListener("input", draw));
draw();