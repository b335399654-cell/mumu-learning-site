// ==================== 1. 真实学习进度与笔记数据 ====================
const STAGES = [
  { num: "阶段 1", title: "Agent 常用操作与高效习惯", status: "done", label: "已完成" },
  { num: "阶段 2", title: "研发基础与大模型底层原理", status: "done", label: "已完成" },
  { num: "阶段 3", title: "建个人学习站与 UI 打磨", status: "done", label: "已完成" },
  { num: "阶段 4", title: "Git 与 GitHub 版本控制", status: "done", label: "已完成" },
  { num: "阶段 5", title: "项目部署上线与自动更新", status: "done", label: "已完成" },
  { num: "阶段 6", title: "长期项目管理、Skill 与子 Agent", status: "done", label: "已完成" }
];

const NOTES = [
  {
    id: "stage1-agent-ops",
    stage: "阶段 1",
    date: "2026-12-01",
    title: "AI Agent 跟网页聊天差在哪？为什么不能拿桌面当目录？",
    summary: "网页聊天只能来回给文字，Agent 能直接读写本地文件、跑终端命令并看报错自修；必须建独立项目文件夹，用纯文本 Markdown 对齐方案。",
    sections: [
      {
        heading: "核心认知",
        points: [
          "网页端只负责问答；本地 Agent 有读写文件和执行终端命令的能力，能看报错后继续尝试修正。",
          "不拿桌面当项目目录，避免 Agent 搜索时误翻无关文件、污染短期记忆（上下文）。",
          "Word 是打包格式，AI 难直接读；前期沟通方案用省字数又容错的 .md，要看排版配色再出 .html。"
        ]
      },
      {
        heading: "实战前开关与提问方式",
        points: [
          "复杂任务开 Plan 模式 + 高思考档位（High / Max），允许它在草稿纸上多推演再动手。",
          "需求没想透时，先让 AI 反问自己 3~5 个问题，不要硬憋长提示词。",
          "发现方向走偏立刻点击停止/打断；改坏文件不要靠“口头撤回”，真正稳妥的后悔药是 Git。"
        ]
      }
    ]
  },
  {
    id: "stage1-handoff-habits",
    stage: "阶段 1",
    date: "2026-12-02",
    title: "防失忆工作法、TUN 模式排错与四个省力习惯",
    summary: "如何做到换新对话不心慌？把决定随时落进项目文档、新窗口先 Plan 核对再动手；加上语音不改错字、让 AI 采访自己和 TUN 模式。",
    sections: [
      {
        heading: "比单纯写 handoff.md 更踏实的做法",
        points: [
          "决定一敲定就写进项目 README，不留在聊天记录里。",
          "任务拆小（5~10 轮搞定一个小块），中途尽量用 /compact 压缩续聊。",
          "必须开新对话时先保留旧窗口重叠试跑，让新窗口先读文件、用 Plan 复述一遍计划再放行；漏了细节可随时用 @ 捞旧对话。"
        ]
      },
      {
        heading: "高效使用习惯与网络排错",
        points: [
          "语音输入不改错字，一口气把完整上下文倒给 AI；写经验文章让 AI 每次追问 1~2 题、只整理原话不脑补。",
          "能截图画框标注、用 Selector 点选网页元素或直接丢官方文档链接的，绝不自己手打描述。",
          "浏览器通但 Agent/终端超时时，检查代理客户端是否开启 TUN 模式（虚拟网卡接管全机流量）。"
        ]
      }
    ]
  },
  {
    id: "stage2-web-basics",
    stage: "阶段 2",
    date: "2026-12-01",
    title: "HTML / CSS / JS 三件套与静态网站为什么刷新会归零",
    summary: "通过亲手运行 hello.html 并用右键检查源码，搞懂骨架、外观、交互三层分工，以及 localStorage 和云端数据库的区别。",
    sections: [
      {
        heading: "前端三层一句口诀",
        points: [
          "HTML 管「页面里有什么」：增删文字、按钮、标题都在这里。",
          "CSS 管「长什么样、摆在哪」：配色、圆角、字号、留白与手机端排版。",
          "JS 管「点完发生什么」：监听点击事件、切换主题、更新计数。"
        ]
      },
      {
        heading: "静态站 vs 动态服务",
        points: [
          "localhost:8000 代表自己电脑上的 8000 号本地服务门牌，只供自己开发预览。",
          "写在普通 JS 变量里的打卡数字存在临时内存，刷新页面即重跑归零；存进 localStorage（本机小抽屉）即可刷新保留，且仍属于免费部署的静态网站。",
          "跨设备同步或全网互评才需要后端服务器 + 数据库；API Key 等密码要放进不上传的 .env 文件。"
        ]
      }
    ]
  },
  {
    id: "stage2-llm-kv-cache",
    stage: "阶段 2",
    date: "2026-12-01",
    title: "大模型底层原理：注意力衰减与 KV Cache 缓存",
    summary: "大模型逐词接龙且自身无记忆；聊太久注意力被稀释会忘开头要求，而 KV Cache 要求固定内容放开头、动态要求追加在末尾。",
    sections: [
      {
        heading: "为什么聊久了 AI 会突然忘规矩？",
        points: [
          "大模型眼里只有切碎的 Token，而且是无状态的——每轮都要把整桌历史打包重新发给它，一个词一个词往后预测。",
          "模型每轮的注意力总预算固定（100%），聊二十轮塞满报错废纸后，开头定好的规矩被严重稀释，这就是长上下文衰减。"
        ]
      },
      {
        heading: "KV Cache 为什么怕改开头？",
        points: [
          "把算过的每个词的 Key（索引标签）和 Value（实际含义）存进显存复用，跨轮复用叫 Prompt Caching。",
          "缓存像多米诺骨牌必须从头一字不差：开头固定规范不动、新指令追在最末尾，既能吃满缓存省钱提速，新指令又在眼皮底下最不容易衰减；一旦开始忘老规矩，就落盘文档开新窗口。"
        ]
      }
    ]
  },
  {
    id: "stage3-building-site",
    stage: "阶段 3",
    date: "2026-12-02",
    title: "木木的学习站 1.0：冷灰群青规范、元素点选改版与聊天实录",
    summary: "已完成阶段 3——定稿风格 B 规范（860px 宽度、1px 细边框、去厚阴影），用元素点选器将左上角改版为「木」字徽标，并把完整聊天原话拆入独立文件 chat-log.js。",
    sections: [
      {
        heading: "本阶段核心收获",
        points: [
          "用具体的 Design Tokens 参数代替“做得高级一点”，全站只保留 1 个群青蓝强调色，读着耐看舒服。",
          "用浏览器元素点选器直接圈出「标题不够大气」，AI 精准改出带「木」字徽标的顶栏，省去翻源码找行。",
          "贯彻「保留原话、只整理不脑补」习惯，把脱敏后的逐字实录拆进 chat-log.js，方便后续阶段持续追加。"
        ]
      }
    ]
  },
  {
    id: "stage4-git-github",
    stage: "阶段 4",
    date: "2026-12-02",
    title: "Git 与 GitHub：本地历史快照、Diff 对比、回滚与分支合并",
    summary: "亲眼看清快照存在隐藏文件夹 .git 里，演练了故意改乱标题再 git diff 对比、git restore 一键复原，并学会用分支安全改版后合回 main 推送上云。",
    sections: [
      {
        heading: "本阶段实操闭环",
        points: [
          "建立 .gitignore 忽略清单挡住 .DS_Store 与 .env 密钥文件，本地署名采用 GitHub 匿名邮箱。",
          "理解并实测 git diff 照妖镜和 git restore 后悔药，改坏页面一秒回到上一笔提交。",
          "通过 feat/stage3-done 分支安全更新阶段进度后合并回 main，并公开推送至 GitHub 仓库。"
        ]
      }
    ]
  },
  {
    id: "stage5-deploy-online",
    stage: "阶段 5",
    date: "2026-12-02",
    title: "GitHub Pages 公网部署：从 localhost:8080 到全球可访问与 CI/CD",
    summary: "把学习站挂上免费的 GitHub Pages，搞懂非商业展示的免费边界，并通过改页脚链接触发 git push 亲眼验证“本地改动、公网自动更新”。",
    sections: [
      {
        heading: "本阶段核心要点",
        points: [
          "本地 localhost:8080 只有自己能开且关机即断；GitHub Pages 让云端 24 小时免费托管静态网页。",
          "免费红线：个人学习展示站长期免费（总容量 1GB / 月流量 100GB 软上限），但不用于电商交易或收集敏感密码。",
          "解决 git push 凭据卡住问题后，实测提交 69ee19e 后不到一分钟公网网页自动更新生效。"
        ]
      }
    ]
  },
  {
    id: "stage6-skill-subagent",
    stage: "阶段 6",
    date: "2026-12-02",
    title: "Skill 按需加载、AGENTS.md 守则与子 Agent 协作",
    summary: "分清全局规则、快捷提示词与 Skill 的分工，建好 sync-learning-site 技能包和网站根目录 AGENTS.md，并避开子 Agent“以为必定省钱”的误区。",
    sections: [
      {
        heading: "本阶段实操产出与原则",
        points: [
          "渐进式加载：平时只看 Skill 目录简介，用时才读全文和脚本，不在全局文档里塞几万字。",
          "写好 Skill 必须去毫无历史记忆的全新窗口测试，且把固定动作写进 scripts/ 脚本程序化。",
          "子 Agent（探索者/执行者/审查者）会带来额外读写开销，只有重任务配合轻量便宜模型才真省钱；小改动由主 Agent 直接做更好。"
        ]
      }
    ]
  }
];

// ==================== 2. 持久化状态（主题 & 学习打卡） ====================
const THEME_KEY = "mumu_site_theme";
const CHECKIN_KEY = "mumu_checkin_count";

const themeToggle = document.getElementById("themeToggle");
const checkinBtn = document.getElementById("checkinBtn");
const checkinStatus = document.getElementById("checkinStatus");
const stageList = document.getElementById("stageList");
const progressSummary = document.getElementById("progressSummary");
const progressFill = document.getElementById("progressFill");
const filterBar = document.getElementById("filterBar");
const notesGrid = document.getElementById("notesGrid");

const noteModal = document.getElementById("noteModal");
const modalClose = document.getElementById("modalClose");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalBody = document.getElementById("modalBody");

let activeStageFilter = "全部";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "浅色模式" : "暗色模式";
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
}

function initCheckin() {
  let count = Number(localStorage.getItem(CHECKIN_KEY) || 0);
  const renderCount = () => {
    checkinStatus.textContent = `已累计打卡 ${count} 次（存在本机浏览器）`;
  };
  renderCount();

  checkinBtn.addEventListener("click", () => {
    count += 1;
    localStorage.setItem(CHECKIN_KEY, String(count));
    renderCount();
  });
}

// ==================== 3. 渲染 6 阶段总进度 ====================
function renderStages() {
  const doneCount = STAGES.filter((s) => s.status === "done").length;
  progressSummary.textContent = `已完成 ${doneCount} / ${STAGES.length} 阶段`;
  progressFill.style.width = `${Math.round((doneCount / STAGES.length) * 100)}%`;
  const progressTrack = progressFill.parentElement;
  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(doneCount));
  }

  stageList.replaceChildren();
  STAGES.forEach((stage) => {
    const li = document.createElement("li");
    li.className = `stage-item${stage.status === "active" ? " is-active" : ""}`;

    const top = document.createElement("div");
    top.className = "stage-top";

    const num = document.createElement("span");
    num.className = "stage-num";
    num.textContent = stage.num;

    const pill = document.createElement("span");
    pill.className = `stage-pill pill-${stage.status}`;
    pill.textContent = stage.label;

    top.append(num, pill);

    const title = document.createElement("div");
    title.className = "stage-title";
    title.textContent = stage.title;

    li.append(top, title);
    stageList.append(li);
  });
}

// ==================== 4. 筛选栏与学习笔记卡片 ====================
function renderFilterBar() {
  const options = ["全部", "阶段 1", "阶段 2", "阶段 3", "阶段 4", "阶段 5", "阶段 6"];
  filterBar.replaceChildren();

  options.forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSelected = activeStageFilter === label;
    btn.className = `filter-btn${isSelected ? " is-selected" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(isSelected));
    btn.textContent = label;
    btn.addEventListener("click", () => {
      activeStageFilter = label;
      renderFilterBar();
      renderNotes();
    });
    filterBar.append(btn);
  });
}

const globalSearch = document.getElementById("globalSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const searchMeta = document.getElementById("searchMeta");
const searchSummary = document.getElementById("searchSummary");

function noteMatchesKeyword(note, kw) {
  if (!kw) return true;
  if (note.title.toLowerCase().includes(kw)) return true;
  if (note.summary.toLowerCase().includes(kw)) return true;
  return note.sections.some(
    (s) =>
      s.heading.toLowerCase().includes(kw) ||
      s.points.some((pt) => pt.toLowerCase().includes(kw))
  );
}

function getFilteredNotes() {
  const kw = searchKeyword.trim().toLowerCase();
  return NOTES.filter((n) => {
    if (activeStageFilter !== "全部" && n.stage !== activeStageFilter) return false;
    return noteMatchesKeyword(n, kw);
  });
}

function renderNotes() {
  const list = getFilteredNotes();
  notesGrid.replaceChildren();

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "没有找到匹配该关键词的学习笔记卡片，试试换个词或点“清空”。";
    notesGrid.append(empty);
    return;
  }

  list.forEach((note) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "note-card";

    const meta = document.createElement("div");
    meta.className = "note-meta";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = note.stage;

    const date = document.createElement("span");
    date.className = "note-date";
    date.textContent = note.date;

    meta.append(badge, date);

    const title = document.createElement("h3");
    title.className = "note-title";
    title.textContent = note.title;

    const summary = document.createElement("p");
    summary.className = "note-summary";
    summary.textContent = note.summary;

    const more = document.createElement("span");
    more.className = "note-more";
    more.textContent = "查看完整笔记 →";

    card.append(meta, title, summary, more);
    card.addEventListener("click", () => openModal(note));
    notesGrid.append(card);
  });
}

// ==================== 5. 笔记详情弹窗 ====================
function openModal(note) {
  modalBadge.textContent = note.stage;
  modalTitle.textContent = note.title;
  modalDate.textContent = `记录日期：${note.date}`;

  modalBody.replaceChildren();
  const lead = document.createElement("p");
  lead.textContent = note.summary;
  modalBody.append(lead);

  note.sections.forEach((sec) => {
    const h4 = document.createElement("h4");
    h4.textContent = sec.heading;
    const ul = document.createElement("ul");
    sec.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.append(li);
    });
    modalBody.append(h4, ul);
  });

  noteModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  noteModal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
noteModal.addEventListener("click", (e) => {
  if (e.target === noteModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !noteModal.hidden) closeModal();
});

// ==================== 6. 聊天实录（完整原话时间线） ====================
const chatSummary = document.getElementById("chatSummary");
const chatSearch = document.getElementById("chatSearch");
const onlyMumuBtn = document.getElementById("onlyMumuBtn");
const expandAllChats = document.getElementById("expandAllChats");
const collapseAllChats = document.getElementById("collapseAllChats");
const chatTimeline = document.getElementById("chatTimeline");

let onlyMumu = false;
let searchKeyword = "";
const openActIds = new Set();

function appendInlineNodes(parent, text) {
  const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  let last = 0;
  let match;
  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > last) {
      parent.append(document.createTextNode(text.slice(last, match.index)));
    }
    const token = match[0];
    if (token.startsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      parent.append(strong);
    } else if (token.startsWith("`")) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      parent.append(code);
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
      if (linkMatch) {
        const a = document.createElement("a");
        a.href = linkMatch[2];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = linkMatch[1];
        parent.append(a);
      } else {
        parent.append(document.createTextNode(token));
      }
    }
    last = tokenRe.lastIndex;
  }
  if (last < text.length) {
    parent.append(document.createTextNode(text.slice(last)));
  }
}

function renderRichText(container, rawText) {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = codeLines.join("\n");
      pre.append(code);
      container.append(pre);
      continue;
    }

    if (/^-{3,}$/.test(trimmed)) {
      container.append(document.createElement("hr"));
      i += 1;
      continue;
    }

    if (/^#{2,4}\s+/.test(trimmed)) {
      const h = document.createElement("h4");
      appendInlineNodes(h, trimmed.replace(/^#{2,4}\s+/, ""));
      container.append(h);
      i += 1;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      const bq = document.createElement("blockquote");
      quoteLines.forEach((ql, idx) => {
        if (idx > 0) bq.append(document.createElement("br"));
        appendInlineNodes(bq, ql);
      });
      container.append(bq);
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const ul = document.createElement("ul");
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const li = document.createElement("li");
        appendInlineNodes(li, lines[i].trim().replace(/^[-*]\s+/, ""));
        ul.append(li);
        i += 1;
      }
      container.append(ul);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const ol = document.createElement("ol");
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const li = document.createElement("li");
        appendInlineNodes(li, lines[i].trim().replace(/^\d+\.\s+/, ""));
        ol.append(li);
        i += 1;
      }
      container.append(ol);
      continue;
    }

    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1].trim())
    ) {
      const parseRow = (rowStr) =>
        rowStr
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = parseRow(trimmed);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        bodyRows.push(parseRow(lines[i]));
        i += 1;
      }

      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      const table = document.createElement("table");
      const thead = document.createElement("thead");
      const headTr = document.createElement("tr");
      headers.forEach((h) => {
        const th = document.createElement("th");
        appendInlineNodes(th, h);
        headTr.append(th);
      });
      thead.append(headTr);
      table.append(thead);

      if (bodyRows.length > 0) {
        const tbody = document.createElement("tbody");
        bodyRows.forEach((cells) => {
          const tr = document.createElement("tr");
          headers.forEach((_, idx) => {
            const td = document.createElement("td");
            appendInlineNodes(td, cells[idx] || "");
            tr.append(td);
          });
          tbody.append(tr);
        });
        table.append(tbody);
      }
      wrap.append(table);
      container.append(wrap);
      continue;
    }

    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("```") &&
      !/^-{3,}$/.test(lines[i].trim()) &&
      !/^#{2,4}\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !(
        lines[i].trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1].trim())
      )
    ) {
      pLines.push(lines[i].trim());
      i += 1;
    }
    const p = document.createElement("p");
    pLines.forEach((pl, idx) => {
      if (idx > 0) p.append(document.createElement("br"));
      appendInlineNodes(p, pl);
    });
    container.append(p);
  }
}

function renderChatTimeline() {
  const acts = Array.isArray(window.CHAT_TIMELINE) ? window.CHAT_TIMELINE : [];
  const kw = searchKeyword.trim().toLowerCase();
  const totalCount = acts.reduce((sum, a) => sum + a.messages.length, 0);
  const mumuCount = acts.reduce(
    (sum, a) => sum + a.messages.filter((m) => m.role === "mumu").length,
    0
  );

  chatSummary.textContent = `共 ${acts.length} 幕 · ${totalCount} 条完整记录（含木木原话 ${mumuCount} 条）`;
  chatTimeline.replaceChildren();

  let matchedActs = 0;

  acts.forEach((act) => {
    const filteredMsgs = act.messages.filter((msg) => {
      if (onlyMumu && msg.role !== "mumu") return false;
      if (kw && !msg.text.toLowerCase().includes(kw)) return false;
      return true;
    });

    if (filteredMsgs.length === 0) return;
    matchedActs += 1;

    const details = document.createElement("details");
    details.className = "chat-act";
    if (kw || openActIds.has(act.id)) {
      details.open = true;
    }
    details.addEventListener("toggle", () => {
      if (details.open) openActIds.add(act.id);
      else openActIds.delete(act.id);
    });

    const summary = document.createElement("summary");
    summary.className = "chat-act-head";

    const info = document.createElement("div");
    info.className = "chat-act-info";

    const title = document.createElement("div");
    title.className = "chat-act-title";
    title.textContent = act.title;

    const desc = document.createElement("div");
    desc.className = "chat-act-summary";
    desc.textContent = `${act.dateRange} · ${act.summary}`;

    info.append(title, desc);

    const right = document.createElement("div");
    right.className = "chat-act-right";

    const count = document.createElement("span");
    count.className = "chat-act-count";
    count.textContent = `${filteredMsgs.length} 条`;

    const arrow = document.createElement("span");
    arrow.className = "chat-act-arrow";
    arrow.textContent = "▶";

    right.append(count, arrow);
    summary.append(info, right);

    const body = document.createElement("div");
    body.className = "chat-act-body";

    filteredMsgs.forEach((msg) => {
      const item = document.createElement("article");
      item.className = `chat-msg ${msg.role === "mumu" ? "is-mumu" : "is-ai"}`;

      const meta = document.createElement("div");
      meta.className = "chat-msg-meta";

      const role = document.createElement("span");
      role.className = "chat-role";
      role.textContent = msg.role === "mumu" ? "木木（我）" : "AI 老师";

      const time = document.createElement("span");
      time.className = "chat-time";
      time.textContent = msg.time;

      meta.append(role, time);

      const content = document.createElement("div");
      content.className = "chat-msg-body";
      renderRichText(content, msg.text);

      item.append(meta, content);
      body.append(item);
    });

    details.append(summary, body);
    chatTimeline.append(details);
  });

  if (matchedActs === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.textContent = "没有找到包含该关键词的原话记录，换个词试试。";
    chatTimeline.append(empty);
  }
}

function updateSearchSummary() {
  const kw = searchKeyword.trim();
  const hasKw = kw.length > 0;
  clearSearchBtn.hidden = !hasKw;
  searchMeta.hidden = !hasKw;
  if (!hasKw) return;

  const noteHits = getFilteredNotes().length;
  const acts = Array.isArray(window.CHAT_TIMELINE) ? window.CHAT_TIMELINE : [];
  const lower = kw.toLowerCase();
  const chatHits = acts.reduce(
    (sum, a) =>
      sum +
      a.messages.filter(
        (m) => (!onlyMumu || m.role === "mumu") && m.text.toLowerCase().includes(lower)
      ).length,
    0
  );

  searchSummary.replaceChildren(
    document.createTextNode("关键词 "),
    (() => {
      const s = document.createElement("strong");
      s.textContent = `“${kw}”`;
      return s;
    })(),
    document.createTextNode(`：命中 ${noteHits} 篇笔记卡片 · ${chatHits} 条聊天实录`)
  );
}

function setSearchKeyword(value) {
  searchKeyword = value;
  if (globalSearch.value !== value) globalSearch.value = value;
  if (chatSearch.value !== value) chatSearch.value = value;
  renderNotes();
  renderChatTimeline();
  updateSearchSummary();
}

function initChatControls() {
  onlyMumuBtn.addEventListener("click", () => {
    onlyMumu = !onlyMumu;
    onlyMumuBtn.classList.toggle("is-selected", onlyMumu);
    renderChatTimeline();
    updateSearchSummary();
  });

  globalSearch.addEventListener("input", (e) => {
    setSearchKeyword(e.target.value);
  });

  chatSearch.addEventListener("input", (e) => {
    setSearchKeyword(e.target.value);
  });

  clearSearchBtn.addEventListener("click", () => {
    setSearchKeyword("");
    globalSearch.focus();
  });

  expandAllChats.addEventListener("click", () => {
    const acts = Array.isArray(window.CHAT_TIMELINE) ? window.CHAT_TIMELINE : [];
    acts.forEach((a) => openActIds.add(a.id));
    renderChatTimeline();
  });

  collapseAllChats.addEventListener("click", () => {
    openActIds.clear();
    renderChatTimeline();
  });
}

// ==================== 初始化 ====================
initTheme();
initCheckin();
renderStages();
renderFilterBar();
renderNotes();
initChatControls();
renderChatTimeline();
updateSearchSummary();
