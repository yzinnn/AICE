"use strict";

const legacyStorageKey = "aice-associate-block-lab-2";
const storageKey = "aice-associate-block-lab-3";
const byId = (id) => document.getElementById(id);
const numberOfQuestions = examRounds.reduce((total, round) => total + round.questions.length, 0);
let storageAvailable = true;

function loadState() {
  const initial = { round: 0, positions: [0, 0, 0, 0], solved: {}, drafts: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? localStorage.getItem(legacyStorageKey));
    if (!saved || !Number.isInteger(saved.round) || !examRounds[saved.round]) return initial;
    return {
      round: saved.round, time: saved.time || 0,
      positions: examRounds.map((round, i) => {
        const position = saved.positions?.[i];
        return Number.isInteger(position) && round.questions[position] ? position : 0;
      }),
      solved: saved.solved || {},
      drafts: saved.drafts || {},
    };
  } catch {
    storageAvailable = false;
    return initial;
  }
}

const state = loadState();

let solutionVisible = false;
let message = "";

const statusText = text => byId("storage-message").textContent = text;
let version, busy=false, pending=false, timer, retry=0;
function cache(){
  try {
    localStorage.setItem(storageKey,JSON.stringify(state));
    storageAvailable=true;
  } catch {storageAvailable=false}
}
function saveState(edit=true){
  state.time=Math.max(Date.now(),(state.time||0)+1);
  if(edit) draft().time=state.time;
  cache();
  pending=true;
  statusText(storageAvailable?"기기 저장됨":"저장 중");
  clearTimeout(timer);
  timer=setTimeout(sync,250);
}
function merge(remote){
  if(!remote)return;
  const newer=(remote.time||0)>(state.time||0);
  for(const [key,value] of Object.entries(remote.drafts)){
    const local=state.drafts[key];
    if(!local||(value.time||0)>(local.time||0)||(!local.time&&!value.time&&
      (value.checked||value.index||value.used?.length||value.choice!=null)))state.drafts[key]=value;
  }
  Object.assign(state.solved,remote.solved);
  if(newer)Object.assign(state,{round:remote.round,positions:remote.positions,time:remote.time});
}
async function sync(){
  if(busy)return;
  busy=true;
  clearTimeout(timer);
  try{
    if(version===undefined){
      const res=await fetch('/api/progress',{cache:'no-store',signal:AbortSignal.timeout(8000)});
      if(!res.ok)throw Error();
      const {data,version:v}=await res.json();
      version=v;
      const before=JSON.stringify(state);
      merge(data);
      if(before!==JSON.stringify(state)){cache();renderQuestion()}
      if(!state.time&&!data&&(Object.keys(state.solved).length||Object.values(state.drafts).some(d=>d.index||d.used?.length||d.choice!=null)||state.round||currentPosition())){
        state.time=1;cache();
      }
      pending ||= !!state.time && (!data||JSON.stringify(state)!==JSON.stringify(data));
    }
    while(pending){
      pending=false;
      const res=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({data:state,version}),keepalive:true,signal:AbortSignal.timeout(8000)});
      if(res.status===409)version=undefined;
      if(!res.ok){pending=true;throw Error()}
      version=(await res.json()).version;
    }
    retry=0;
    statusText(version?'저장됨':'자동 저장');
  }catch{
    if(state.time)pending=true;
    if(version!==undefined)version=undefined;
    statusText(storageAvailable&&state.time?'기기 저장됨':'저장 재시도 중');
    clearTimeout(timer);
    timer=setTimeout(sync,Math.min(30000,1000*2**retry++));
  }finally{busy=false}
}
window.addEventListener('online',sync);
window.addEventListener('pagehide',()=>{if(pending)sync()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pending)sync()});
function currentRound() {
  return examRounds[state.round];
}

function currentPosition() {
  return state.positions[state.round];
}

function currentQuestion() {
  return currentRound().questions[currentPosition()];
}

function questionKey(round, question) {
  return `${round.n}/${question.id}`;
}

function draft() {
  const q = currentQuestion();
  const key = questionKey(currentRound(), q);
  const old = state.drafts[key];
  if (!old || (q.steps && !Array.isArray(old.used))) {
    const completed = old?.checked && state.solved[key];
    state.drafts[key] = q.choices ? {choice:null, checked:false}
      : {index: completed ? q.steps.length : 0, used:[], checked:Boolean(completed)};
  }
  return state.drafts[key];
}

function button(className, title) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  if (title) element.textContent = title;
  return element;
}

function inlineText(element, text) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  for (const token of tokens) {
    if (!token) continue;
    if (token.startsWith("`") && token.endsWith("`")) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      element.append(code);
    } else if (token.startsWith("**") && token.endsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      element.append(strong);
    } else {
      element.append(document.createTextNode(token));
    }
  }
}

function renderRichText(element, text) {
  element.replaceChildren();
  let list = null;
  for (const sourceLine of text.split("\n")) {
    const line = sourceLine.trim();
    if (!line) {
      list = null;
      continue;
    }
    const bullet = line.match(/^([-*]|\d+\.)\s+(.*)$/);
    if (bullet) {
      const type = /\d/.test(bullet[1]) ? "OL" : "UL";
      if (list?.tagName !== type) {
        list = document.createElement(type.toLowerCase());
        element.append(list);
      }
      const item = document.createElement("li");
      inlineText(item, bullet[2]);
      list.append(item);
    } else {
      list = null;
      const paragraph = document.createElement("p");
      inlineText(paragraph, line);
      element.append(paragraph);
    }
  }
}

function codeSample(text) {
  const pre = document.createElement("pre");
  pre.tabIndex = 0;
  const code = document.createElement("code");
  code.textContent = text;
  pre.append(code);
  return pre;
}

function updateProgress() {
  const total = examRounds.reduce((count, round) => (
    count + round.questions.filter((question) => state.solved[questionKey(round, question)]).length
  ), 0);
  byId("progress").value = total;
  byId("progress").max = numberOfQuestions;
  byId("progress-value").textContent = `${total} / ${numberOfQuestions}`;

  const round = currentRound();
  const container = byId("question-list");
  const solvedHere = round.questions.filter((question) => state.solved[questionKey(round, question)]).length;
  byId("round-progress").textContent = `${solvedHere} / ${round.questions.length}`;
  for (const element of container.children) {
    const question = round.questions[Number(element.dataset.position)];
    const solved = Boolean(state.solved[questionKey(round, question)]);
    element.classList.toggle("solved", solved);
    element.setAttribute("aria-label", `${question.id}번${solved ? ", 풀이 완료" : ""}`);
  }
}

function renderNavigation() {
  const roundButtons = examRounds.map((round, index) => {
    const element = button("round-button");
    element.setAttribute("aria-label", `${round.n}회 ${round.title}`);
    element.setAttribute("aria-current", String(index === state.round));
    const marker = document.createElement("span");
    marker.className = "round-index";
    marker.textContent = `${round.n}회`;
    const title = document.createElement("span");
    title.className = "round-name";
    title.textContent = round.title;
    element.append(marker, title);
    element.addEventListener("click", () => navigate(index, state.positions[index]));
    return element;
  });
  byId("round-list").replaceChildren(...roundButtons);

  const round = currentRound();
  const positions = round.questions.map((question, index) => {
    const element = button("question-item", question.id);
    element.dataset.position = index;
    element.setAttribute("aria-current", String(index === currentPosition()));
    element.addEventListener("click", () => navigate(state.round, index));
    return element;
  });
  byId("question-list").replaceChildren(...positions);
  const atStart = state.round === 0 && currentPosition() === 0;
  const atEnd = state.round === examRounds.length - 1 && currentPosition() === round.questions.length - 1;
  byId("previous").disabled = atStart;
  byId("next").disabled = atEnd;
  byId("page-position").textContent = `${currentPosition() + 1} / ${round.questions.length}`;
  updateProgress();
}

function renderPrompt() {
  const round = currentRound();
  const question = currentQuestion();
  byId("round-caption").textContent = `${round.n}회 ${round.title} · ${round.taskType}`;
  byId("question-number").textContent = `문제 ${question.id}`;
  const [heading, ...body] = question.prompt.split("\n");
  const title = byId("prompt-title");
  title.replaceChildren();
  inlineText(title, heading);
  renderRichText(byId("prompt-body"), body.filter((line) => line.trim() !== "조건은 다음과 같습니다.").join("\n"));

  const details = byId("source-details");
  const source = byId("source-content");
  details.open = false;
  details.hidden = !question.scaffold && !question.output && !question.context;
  byId("source-label").textContent = question.output
    ? "앞 문항 출력 보기"
    : question.scaffold ? "문제에서 준 코드" : "문제 배경";
  source.replaceChildren();
  if (question.context) {
    const context = document.createElement("div");
    context.className = "rich-text";
    renderRichText(context, question.context);
    source.append(context);
  }
  if (question.scaffold || question.output) source.append(codeSample(question.scaffold || question.output));
}

const keyboard = byId("keyboard");
const grip = byId("grip");
const mobile = window.matchMedia("(max-width:700px)");
let keyboardRatio = 0.43;
try {
  const saved = localStorage.getItem("aice-keyboard-position");
  if (saved && Number.isFinite(Number(saved))) keyboardRatio = Number(saved);
} catch {}

function placeKeyboard(top = keyboardRatio * window.innerHeight) {
  if (!mobile.matches || !keyboard.offsetHeight || keyboard.classList.contains("finished")) return;
  const limit = window.innerHeight - keyboard.offsetHeight - 12;
  const position = Math.max(0, Math.min(limit, Math.max(106, top)));
  document.documentElement.style.setProperty("--keyboard-top", position + "px");
}

function rememberPosition() {
  keyboardRatio = keyboard.getBoundingClientRect().top / window.innerHeight;
  try {
    localStorage.setItem("aice-keyboard-position", String(keyboardRatio));
  } catch {}
}

let drag = null;
grip.addEventListener("pointerdown", event => {
  if (!event.isPrimary) return;
  grip.setPointerCapture(event.pointerId);
  drag = {id:event.pointerId, offset:event.clientY - keyboard.getBoundingClientRect().top};
});
grip.addEventListener("pointermove", event => {
  if (drag?.id === event.pointerId) placeKeyboard(event.clientY - drag.offset);
});
grip.addEventListener("lostpointercapture", event => {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  rememberPosition();
});
grip.addEventListener("keydown", event => {
  if (!["ArrowUp","ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  placeKeyboard(keyboard.getBoundingClientRect().top + (event.key === "ArrowUp" ? -24 : 24));
  rememberPosition();
});
window.addEventListener("resize", () => placeKeyboard());

function renderBlocks(q, attempt) {
  const step = q.steps[attempt.index];
  byId("hint").hidden = !step;
  const history = byId("history");
  history.textContent = q.steps.slice(0, attempt.index).map(item => item.line).join("\n");
  history.hidden = !attempt.index;

  byId("step").textContent = step ? `코드 조립 · ${attempt.index+1} / ${q.steps.length}줄` : "코드 완성";
  byId("undo").disabled = !attempt.index && !attempt.used.length;
  const sentence = byId("sentence");
  const bank = byId("bank");
  const previousScroll = bank.dataset.line === String(attempt.index) ? bank.scrollTop : 0;
  bank.dataset.line = attempt.index;
  sentence.replaceChildren();
  bank.replaceChildren();
  sentence.hidden = bank.hidden = !step;
  const guide = byId("guide");
  guide.hidden = !step;
  keyboard.classList.toggle("finished", !step);
  placeKeyboard();
  if (!mobile.matches) history.scrollTop = history.scrollHeight;
  if (!step) return;
  guide.textContent = "블록을 순서대로 눌러주세요.";
  if (mobile.matches) guide.textContent = "위쪽 손잡이를 끌어 자판 높이를 조절하세요.";
  guide.className = "";
  for (const id of attempt.used) {
    const tile = document.createElement("span");
    tile.textContent = step.bank[id];
    sentence.append(tile);
  }
  step.bank.forEach((part, id) => {
    const tile = button("piece", part);
    tile.disabled = attempt.used.includes(id);
    tile.addEventListener("click", () => {
      if (part !== step.parts[attempt.used.length]) {
        guide.textContent = "다른 블록을 골라보세요.";
        guide.className = "miss";
        tile.classList.add("miss");
        return;
      }
      attempt.used.push(id);
      if (attempt.used.length === step.parts.length) {
        attempt.index++;
        attempt.used = [];
      }
      if (attempt.index === q.steps.length) check();
      else updateAfterEdit(attempt);
    });
    bank.append(tile);
  });
  sentence.scrollTop = sentence.scrollHeight;
  bank.scrollTop = previousScroll;
}

byId("hint").addEventListener("click", () => {
  const attempt = draft();
  const step = currentQuestion().steps[attempt.index];
  const answer = step.parts[attempt.used.length];
  const tile = Array.from(byId("bank").children).find(item => !item.disabled && item.textContent === answer);
  tile.classList.add("suggested");
  const bank = byId("bank");
  if (mobile.matches) {
    const bounds = tile.getBoundingClientRect();
    const area = bank.getBoundingClientRect();
    if (bounds.top < area.top || bounds.bottom > area.bottom) bank.scrollTop += bounds.top - area.top - 4;
  } else tile.scrollIntoView({block:"nearest"});
  byId("guide").className = "";
  byId("guide").textContent = "다음 블록은 " + answer + " 입니다.";
});

byId("undo").addEventListener("click", () => {
  const attempt = draft();
  if (!attempt.used.length && attempt.index) {
    const step = currentQuestion().steps[--attempt.index];
    for (const part of step.parts) {
      attempt.used.push(step.bank.findIndex((value, i) => value === part && !attempt.used.includes(i)));
    }
  }
  attempt.used.pop();
  updateAfterEdit(attempt);
});

function renderChoices(question, attempt) {
  const elements = question.choices.map((value, index) => {
    const element = button("choice");
    element.dataset.choice = index;
    element.setAttribute("aria-pressed", String(attempt.choice === index));
    const marker = document.createElement("span");
    marker.textContent = String(index + 1).padStart(2,"0");
    element.append(marker, document.createTextNode(value));
    if (attempt.checked && index === attempt.choice) {
      element.classList.add(index === question.correct ? "checked" : "wrong");
    }
    return element;
  });
  byId("choice-list").replaceChildren(...elements);
}

function renderFeedback(question, attempt) {
  const feedback = byId("feedback");
  feedback.className = "feedback";
  if (message) {
    feedback.textContent = message;
    return;
  }
  if (!attempt.checked) {
    feedback.textContent = "";
    return;
  }
  const wrong = question.choices && attempt.choice !== question.correct;
  feedback.classList.add(wrong ? "incorrect" : "correct");
  feedback.textContent = wrong ? "다른 답을 골라보세요." : "정답이에요.";
}

function renderExercise() {
  const question = currentQuestion();
  const attempt = draft();
  byId("code-exercise").hidden = Boolean(question.choices);
  byId("choice-exercise").hidden = !question.choices;
  if (question.choices) {
    renderChoices(question, attempt);
  } else {
    renderBlocks(question, attempt);
  }
  byId("check").hidden = !question.choices;
  renderFeedback(question, attempt);
  byId("reset").disabled = question.choices
    ? attempt.choice === null
    : !attempt.index && !attempt.used.length;
}

function renderSolution() {
  const section = byId("solution");
  const content = byId("solution-content");
  const question = currentQuestion();
  const reveal = byId("reveal");
  section.hidden = !solutionVisible;
  reveal.textContent = solutionVisible ? "정답 닫기" : "정답 보기";
  reveal.setAttribute("aria-expanded", String(solutionVisible));
  byId("copy-status").textContent = "";
  if (!solutionVisible) {
    placeKeyboard();
    return;
  }

  content.replaceChildren();
  byId("copy").hidden = Boolean(question.choices);
  if (question.choices) {
    const answer = document.createElement("p");
    answer.className = "solution-choice";
    answer.textContent = question.choices[question.correct];
    content.append(answer);
  } else {
    content.append(codeSample(question.solution));
  }
  if (question.note) {
    const note = document.createElement("div");
    note.className = "rich-text";
    renderRichText(note, question.note);
    content.append(note);
  }
}

function renderQuestion() {
  document.querySelector(".prompt-card").scrollTop = 0;
  byId("choice-exercise").scrollTop = 0;
  byId("solution").scrollTop = 0;
  byId("bank").scrollTop = 0;
  solutionVisible = false;
  message = "";
  renderNavigation();
  renderPrompt();
  renderExercise();
  renderSolution();
}

function navigate(round, position) {
  state.round = round;
  state.positions[round] = position;
  saveState(false);
  document.querySelector(".layout").scrollTop=0;
  if (window.matchMedia("(max-width: 700px)").matches) {
    byId("question-navigation").open = false;
  }
  renderQuestion();
  byId("prompt-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function moveBy(direction) {
  const position = currentPosition() + direction;
  if (currentRound().questions[position]) {
    navigate(state.round, position);
    return;
  }
  const nearbyRound = examRounds[state.round + direction];
  if (nearbyRound) navigate(state.round + direction, direction > 0 ? 0 : nearbyRound.questions.length - 1);
}

function updateAfterEdit(attempt) {
  attempt.checked = false;
  message = "";
  saveState();
  renderExercise();
}

byId("choice-list").addEventListener("click", (event) => {
  const option = event.target.closest("[data-choice]");
  if (!option) return;
  const attempt = draft();
  attempt.choice = Number(option.dataset.choice);
  updateAfterEdit(attempt);
  if (event.detail === 0) byId("choice-list").children[attempt.choice].focus();
});

function check() {
  const question = currentQuestion();
  const attempt = draft();
  if (question.steps && attempt.index < question.steps.length) return;
  if (question.choices && attempt.choice === null) {
    message = "답을 먼저 골라주세요.";
    renderFeedback(question, attempt);
    return;
  }

  message = "";
  attempt.checked = true;
  const correct = question.choices ? attempt.choice === question.correct : attempt.index === question.steps.length;
  if (correct) state.solved[questionKey(currentRound(), question)] = true;
  saveState();
  renderExercise();
  updateProgress();
}

byId("check").addEventListener("click", check);
byId("previous").addEventListener("click", () => moveBy(-1));
byId("next").addEventListener("click", () => moveBy(1));
byId("reset").addEventListener("click", () => {
  const key = questionKey(currentRound(), currentQuestion());
  delete state.drafts[key];
  solutionVisible = false;
  renderSolution();
  updateAfterEdit(draft());
});
byId("close-answer").addEventListener("click", () => byId("reveal").click());
byId("reveal").addEventListener("click", () => {
  solutionVisible = !solutionVisible;
  renderSolution();
  if (solutionVisible) byId("solution").scrollIntoView({ block: "nearest" });
});
byId("copy").addEventListener("click", async () => {
  const question = currentQuestion();
  try {
    await navigator.clipboard.writeText(question.solution);
    if (currentQuestion() === question) byId("copy-status").textContent = "코드를 복사했어요.";
  } catch {
    if (currentQuestion() !== question) return;
    const code = byId("solution-content").querySelector("code");
    if (!code) return;
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    byId("copy-status").textContent = "선택된 코드를 복사할 수 있어요.";
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    check();
  }
});

if (window.matchMedia("(max-width: 700px)").matches) byId("question-navigation").open = false;
renderQuestion();

sync();
