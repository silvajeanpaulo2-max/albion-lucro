/* Calendário visual, sem chamadas de rede nem dados pessoais. */
(() => {
  "use strict";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "numeric", day: "numeric"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.filter(p => p.type !== "literal").map(p => [p.type, Number(p.value)]));
  const {year, month, day} = values;
  const today = Date.UTC(year, month - 1, day);
  // Computus gregoriano: domingo de Páscoa, para localizar o Carnaval.
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,
    f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,
    i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  const p=h+l-7*m+114, easter=Date.UTC(year, Math.floor(p/31)-1, 1+p%31);
  const toEaster=(easter-today)/86400000;
  const season = month===12 && day<=26 ? "natal"
    : (month===12 && day>=27) || (month===1 && day<=6) ? "ano-novo"
    : toEaster>=46 && toEaster<=50 ? "carnaval"
    : month===6 ? "junina"
    : month===10 && day>=24 ? "halloween"
    : "classico";
  const events = {
    natal: ["Edição de Natal", "✦", "Boas festas, viajante!"],
    "ano-novo": ["Edição de Ano Novo", "✷", "Um belo ano de aventuras!"],
    carnaval: ["Edição de Carnaval", "◆", "Bom Carnaval, viajante!"],
    junina: ["Edição de Festa Junina", "◇", "O arraiá chegou na taverna!"],
    halloween: ["Edição de Halloween", "☾", "Que a sorte proteja sua carga!"]
  };
  document.documentElement.dataset.season = season;
  if (!events[season]) return;
  const [label, mark, greeting] = events[season];
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-season-label]").forEach(node => { node.textContent = label; });
    document.querySelectorAll("[data-season-mark]").forEach(node => { node.textContent = mark; });
    document.querySelectorAll("[data-season-greeting]").forEach(node => { node.textContent = greeting; });
  }, { once: true });
})();
