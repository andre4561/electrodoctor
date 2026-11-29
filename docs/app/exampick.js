// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — добавить осмотр в карточку клиента (выбор включённого пункта → заполнение).
import * as Exams from "./exams.js";
import * as Settings from "./settings.js";
import * as I18n from "./i18n.js";
import { lockScroll, unlockScroll } from "./ui.js";
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function enabledExams() {
    Exams.applyOwn(Settings.load().exams);
    return Exams.all().filter(Exams.isEnabled);
}
function checkBoxes(lines, cols2) {
    if (!lines.length)
        return "";
    return `<div class="exam-check-list${cols2 ? " cols-2" : ""}">${lines.map(l => `<label class="exam-check"><input type="checkbox" name="el" value="${esc(l.id)}"> <span>${esc(l.label)}</span></label>`).join("")}</div>`;
}
function radioFillHtml(line) {
    const opts = line.options || [];
    const name = "el-r-" + line.id;
    return `<div class="exam-sign-row" data-line="${esc(line.id)}">
    <b>${esc(line.label)}</b>
    <div class="exam-sign-radios" role="radiogroup" aria-label="${esc(line.label)}">${opts.map(([val, t]) => `<label class="choice-radio"><input type="radio" name="${esc(name)}" data-line="${esc(line.id)}" value="${esc(val)}"> ${esc(t)}</label>`).join("")}</div>
  </div>`;
}
function fillFormHtml(it) {
    const lines = Exams.flatSigns(it);
    const note = lines.find(l => l.id === "note" || (Exams.usesText(l) && l === lines[lines.length - 1]));
    const body = lines.filter(l => l !== note);
    const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
    const where = body.filter(l => l.id.startsWith("where_"));
    const checks = body.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
    const rest = body.filter(l => !Exams.usesCheck(l));
    const onlyChecks = body.length > 0 && body.every(l => Exams.usesCheck(l));
    const onlyNumber = rest.length === 1 && Exams.usesNumber(rest[0]) && !checks.length && !where.length;
    if (onlyChecks) {
        return `${checkBoxes(checks, true)}
      ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxes(where, true)}` : ""}
      ${note ? `<hr class="exam-sep" aria-hidden="true"><label class="exam-comment"><span class="muted">${esc(notePh)}</span>
        <textarea name="el-note" data-line="${esc(note.id)}" rows="3" placeholder="${esc(notePh)}"></textarea></label>` : ""}`;
    }
    if (onlyNumber) {
        const num = rest[0];
        const hint = it.id === "gen_resp_rate"
            ? I18n.t("set.exam.rr_hint", "сколько дыхательных движений в минуту")
            : "";
        return `<label class="exam-num-preview">
        <input type="number" name="el-num" data-line="${esc(num.id)}" inputmode="numeric" step="1" min="0" aria-label="${esc(hint || num.label)}">
        ${hint ? `<span class="muted">— ${esc(hint)}</span>` : `<span class="muted">${esc(num.label)}</span>`}
      </label>
      ${note ? `<hr class="exam-sep" aria-hidden="true"><label class="exam-comment"><span class="muted">${esc(notePh)}</span>
        <textarea name="el-note" data-line="${esc(note.id)}" rows="3" placeholder="${esc(notePh)}"></textarea></label>` : ""}`;
    }
    const rows = rest.map(l => {
        if (Exams.usesRadio(l))
            return radioFillHtml(l);
        if (Exams.usesNumber(l)) {
            return `<div class="exam-sign-row"><b>${esc(l.label)}</b>
        <input type="number" name="el-num" data-line="${esc(l.id)}" step="any"></div>`;
        }
        if (Exams.usesSlider(l)) {
            const ends = Exams.scaleEnds(l) || { from: "0", to: "100" };
            return `<div class="exam-sign-row"><b>${esc(l.label)}</b>
        <div class="exam-sign-scale"><span class="muted">${esc(ends.from)}</span>
          <input type="range" name="el-sl" data-line="${esc(l.id)}" min="0" max="100" value="50">
          <span class="muted">${esc(ends.to)}</span></div></div>`;
        }
        return `<div class="exam-sign-row"><b>${esc(l.label)}</b>
      <textarea name="el-text" data-line="${esc(l.id)}" rows="2"></textarea></div>`;
    }).join("");
    return `<div class="exam-signs-preview">
    ${checks.length ? checkBoxes(checks, true) : ""}
    ${rows}
    ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxes(where, true)}` : ""}
    ${note ? `<hr class="exam-sep" aria-hidden="true"><label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="el-note" data-line="${esc(note.id)}" rows="3" placeholder="${esc(notePh)}"></textarea></label>` : ""}
  </div>`;
}
function readFill(body, it) {
    const values = {};
    for (const l of Exams.flatSigns(it)) {
        if (Exams.usesCheck(l)) {
            const on = [...body.querySelectorAll("input[name=el]")].find(i => i.value === l.id)?.checked;
            if (on)
                values[l.id] = 1;
            continue;
        }
        if (Exams.usesRadio(l)) {
            const on = body.querySelector(`input[type=radio][data-line="${l.id}"]:checked`);
            if (on)
                values[l.id] = on.value;
            continue;
        }
        if (Exams.usesNumber(l)) {
            const el = [...body.querySelectorAll("input[name=el-num]")].find(i => i.dataset.line === l.id);
            if (el && el.value !== "")
                values[l.id] = Number(el.value);
            continue;
        }
        if (Exams.usesSlider(l)) {
            const el = [...body.querySelectorAll("input[name=el-sl]")].find(i => i.dataset.line === l.id);
            if (el)
                values[l.id] = Number(el.value);
            continue;
        }
        const ta = [...body.querySelectorAll("textarea[data-line]")].find(i => i.dataset.line === l.id);
        const t = (ta?.value || "").trim();
        if (t)
            values[l.id] = t;
    }
    return values;
}
function hasAny(values) {
    return Object.keys(values).length > 0;
}
/** Окно: список включённых осмотров → форма → сохранить. */
export function openExamPicker(opts) {
    const list = enabledExams();
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.innerHTML = `<div class="cv-dialog exampick-dlg" role="dialog" aria-modal="true" aria-labelledby="exampick-title">
    <div class="cv-head"><b id="exampick-title">${esc(I18n.t("params.exam.pick_title", "Добавить осмотр"))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <div class="exampick-body" id="exampick-body"></div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const body = ov.querySelector("#exampick-body");
    const titleEl = ov.querySelector("#exampick-title");
    let groupId = null;
    let picked = null;
    const byGroup = new Map();
    for (const it of list) {
        const g = it.group || "other";
        if (!byGroup.has(g))
            byGroup.set(g, []);
        byGroup.get(g).push(it);
    }
    const activeGroups = Exams.GROUPS.filter(g => (byGroup.get(g.id) || []).length > 0);
    const plural = (n) => {
        if (I18n.getLocale() === "en")
            return n === 1 ? "item" : "items";
        if (n % 10 === 1 && n % 100 !== 11)
            return I18n.t("set.exam.item.one", "пункт");
        if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14))
            return I18n.t("set.exam.item.few", "пункта");
        return I18n.t("set.exam.item.many", "пунктов");
    };
    const close = () => {
        document.removeEventListener("keydown", onKey);
        ov.remove();
        unlockScroll();
    };
    const onKey = (e) => {
        if (e.key !== "Escape")
            return;
        if (picked && groupId) {
            picked = null;
            drawGroup(groupId);
        }
        else if (groupId) {
            groupId = null;
            drawHome();
        }
        else
            close();
    };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov)
        close(); });
    ov.querySelector("[data-close]").addEventListener("click", close);
    const drawHome = () => {
        groupId = null;
        picked = null;
        titleEl.textContent = I18n.t("params.exam.pick_title", "Добавить осмотр");
        if (!list.length) {
            body.innerHTML = `<p class="muted">${esc(I18n.t("params.exam.none_on", "Нет включённых осмотров. Включите пункты в Настройки → Осмотр."))}</p>
        <p><a href="#/settings/exam">${esc(I18n.t("params.exam.to_settings", "Открыть настройки осмотра"))}</a></p>`;
            return;
        }
        body.innerHTML = `<p class="muted exampick-lead">${esc(I18n.t("params.exam.pick_cats", "Сначала выберите раздел осмотра."))}</p>
      <div class="dx-grid exampick-grid">${activeGroups.map(g => {
            const n = (byGroup.get(g.id) || []).length;
            const gTitle = I18n.t("set.exam.g." + g.id, g.title);
            const gDesc = I18n.t("set.exam.g." + g.id + ".desc", g.desc);
            return `<button type="button" class="dx-card exampick-card" data-group="${esc(g.id)}">
          <span class="dx-name">${esc(gTitle)}</span>
          <span class="dx-desc">${esc(gDesc)}</span>
          <span class="dx-count">${n} ${plural(n)}</span></button>`;
        }).join("")}</div>`;
        body.querySelectorAll("[data-group]").forEach(btn => {
            btn.onclick = () => drawGroup(btn.dataset.group);
        });
    };
    const drawGroup = (gid) => {
        groupId = gid;
        picked = null;
        const g = Exams.GROUPS.find(x => x.id === gid);
        const items = byGroup.get(gid) || [];
        titleEl.textContent = g ? I18n.t("set.exam.g." + g.id, g.title) : gid;
        body.innerHTML = `<p class="muted exampick-lead">${esc(I18n.t("params.exam.pick_lead", "Выберите осмотр — откроется бланк для заполнения."))}</p>
      <div class="exampick-list">${items.map(it => `<button type="button" class="btn exampick-item" data-exam="${esc(it.id)}">${esc(it.name)}</button>`).join("")}</div>
      <div class="exam-actions" style="margin-top:14px">
        <button type="button" class="btn" data-back>${esc(I18n.t("params.exam.back_cats", "← К разделам"))}</button>
      </div>`;
        body.querySelector("[data-back]").onclick = () => drawHome();
        body.querySelectorAll("[data-exam]").forEach(btn => {
            btn.onclick = () => {
                const it = items.find(x => x.id === btn.dataset.exam);
                if (it)
                    drawFill(it);
            };
        });
    };
    const drawFill = (it) => {
        picked = it;
        titleEl.textContent = it.name;
        body.innerHTML = `${fillFormHtml(it)}
      <div class="exam-actions" style="margin-top:14px">
        <button type="button" class="btn" data-back>${esc(I18n.t("params.exam.back", "← К списку"))}</button>
        <span class="grow"></span>
        <button type="button" class="btn primary" data-save>${esc(I18n.t("common.save", "Сохранить"))}</button>
      </div>
      <p class="muted exam-fill-msg" aria-live="polite"></p>`;
        body.querySelector("[data-back]").onclick = () => {
            if (groupId)
                drawGroup(groupId);
            else
                drawHome();
        };
        body.querySelector("[data-save]").onclick = () => {
            const values = readFill(body, it);
            const msg = body.querySelector(".exam-fill-msg");
            if (!hasAny(values)) {
                msg.textContent = I18n.t("params.exam.need_any", "Отметьте хотя бы один пункт или напишите комментарий.");
                return;
            }
            const fill = {
                id: "ef_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
                examId: it.id,
                name: it.name,
                savedAt: new Date().toISOString(),
                values,
            };
            opts.onSaved(fill);
            close();
        };
    };
    drawHome();
}
/** Краткая выписка результата для списка под «Осмотр». */
export function fillSummary(fill) {
    Exams.applyOwn(Settings.load().exams);
    const it = Exams.get(fill.examId);
    const parts = [];
    const noteParts = [];
    if (it) {
        for (const l of Exams.flatSigns(it)) {
            const v = fill.values[l.id];
            if (v === undefined || v === "" || v === 0)
                continue;
            if (Exams.usesCheck(l) && v)
                parts.push(l.label);
            else if (Exams.usesText(l))
                noteParts.push(String(v));
            else if (Exams.usesRadio(l)) {
                const lab = (l.options || []).find(o => o[0] === String(v))?.[1] || String(v);
                parts.push(`${l.label}: ${lab}`);
            }
            else if (Exams.usesNumber(l) || Exams.usesSlider(l))
                parts.push(`${l.label}: ${v}`);
            else
                parts.push(`${l.label}: ${v}`);
        }
    }
    else {
        for (const [k, v] of Object.entries(fill.values)) {
            if (v === undefined || v === "" || v === 0)
                continue;
            if (typeof v === "number" && v === 1)
                parts.push(k);
            else
                noteParts.push(String(v));
        }
    }
    const head = parts.join(", ");
    const note = noteParts.join(" · ");
    if (head && note)
        return head + ". " + note;
    return head || note || "—";
}
