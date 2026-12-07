const $ = id => document.getElementById(id);
let habitats = [];
let questions = [];

function esc(value) {
  return String(value ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}
function notify(text, error=false) {
  $("message").textContent = text;
  $("message").className = "mb-5 text-sm " + (error ? "text-red-400" : "text-[#b7d3a5]");
}
function lines(id) { return $(id).value.split("\n").map(x=>x.trim()).filter(Boolean); }

async function authorize() {
  if (!API.token()) { location.href="account.html"; return false; }
  try {
    const result = await API.request("/api/auth/me");
    const user = result.user || result.data || API.user();
    if (String(user?.role || "").toLowerCase() !== "admin") {
      alert("Admin access only."); location.href="profile.html"; return false;
    }
    return true;
  } catch {
    API.logout(); location.href="account.html"; return false;
  }
}

async function loadOverview() {
  try {
    const r = await API.request("/api/admin/overview");
    const d = r.data || {};
    $("statAnimals").textContent=d.animals ?? "—";
    $("statHabitats").textContent=d.habitats ?? "—";
    $("statUsers").textContent=d.users ?? "—";
    $("statQuizzes").textContent=d.completedQuizzes ?? "—";
  } catch(e) { notify("Dashboard statistics unavailable: "+e.message,true); }
}
async function checkHealth() {
  $("healthStatus").textContent="Checking database connectivity…";
  try {
    const r=await API.request("/api/admin/health");
    $("healthStatus").textContent="Healthy · Database reachable · "+r.databaseCheckMs+" ms · "+new Date(r.checkedAtUtc).toLocaleString();
    $("healthStatus").className="mt-4 text-sm text-green-400";
  } catch(e) {
    $("healthStatus").textContent="Degraded or unavailable · "+e.message;
    $("healthStatus").className="mt-4 text-sm text-red-400";
  }
}

async function loadHabitats() {
  $("habitatRows").innerHTML='<tr><td colspan="3" class="muted py-5">Loading…</td></tr>';
  try {
    const r=await API.request("/api/admin/habitats"); habitats=r.data||[];
    $("habitatRows").innerHTML=habitats.length ? habitats.map(h=>`
      <tr><td><strong>${esc(h.name)}</strong><div class="muted text-xs">${esc(h.climate)}</div></td>
      <td>${esc(h.type)}<div class="muted text-xs">${esc(h.location)}</div></td>
      <td><div class="flex gap-2"><button class="btn outline text-xs" data-edit-habitat="${esc(h.id)}">Edit</button><button class="btn danger text-xs" data-delete-habitat="${esc(h.id)}">Delete</button></div></td></tr>`).join("") :
      '<tr><td colspan="3" class="muted py-5">No habitats found.</td></tr>';
  } catch(e) { $("habitatRows").innerHTML='<tr><td colspan="3" class="text-red-400 py-5">'+esc(e.message)+'</td></tr>'; }
}
function resetHabitat() {
  $("habitatForm").reset(); $("habitatId").value=""; $("saveHabitat").textContent="Save habitat";
}
function editHabitat(id) {
  const h=habitats.find(x=>x.id===id); if(!h)return;
  $("habitatId").value=h.id; $("habitatName").value=h.name||""; $("habitatType").value=h.type||"";
  $("habitatLocation").value=h.location||""; $("habitatClimate").value=h.climate||"";
  $("habitatImage").value=h.imageUrl||""; $("habitatDescription").value=h.description||"";
  $("habitatAnimals").value=(h.animals||[]).join("\n"); $("habitatThreats").value=(h.threats||[]).join("\n");
  $("habitatActions").value=(h.conservationActions||[]).join("\n"); $("saveHabitat").textContent="Update habitat";
  $("habitatForm").scrollIntoView({behavior:"smooth",block:"center"});
}
async function deleteHabitat(id) {
  const h=habitats.find(x=>x.id===id); if(!h||!confirm("Delete habitat '"+h.name+"'? Linked animal records prevent deletion."))return;
  try { const r=await API.request("/api/admin/habitats/"+id,{method:"DELETE"});notify(r.message||"Habitat deleted.");await loadHabitats();await loadOverview(); }
  catch(e){notify(e.message,true);}
}
$("habitatRows").addEventListener("click",e=>{
  const edit=e.target.closest("[data-edit-habitat]"); const del=e.target.closest("[data-delete-habitat]");
  if(edit)editHabitat(edit.dataset.editHabitat); if(del)deleteHabitat(del.dataset.deleteHabitat);
});
$("habitatForm").addEventListener("submit",async e=>{
  e.preventDefault(); const id=$("habitatId").value;
  const payload={name:$("habitatName").value.trim(),type:$("habitatType").value.trim(),location:$("habitatLocation").value.trim(),climate:$("habitatClimate").value.trim(),imageUrl:$("habitatImage").value.trim(),description:$("habitatDescription").value.trim(),animals:lines("habitatAnimals"),threats:lines("habitatThreats"),conservationActions:lines("habitatActions")};
  $("saveHabitat").disabled=true;
  try {
    const r=await API.request(id?"/api/admin/habitats/"+id:"/api/admin/habitats",{method:id?"PUT":"POST",body:JSON.stringify(payload)});
    notify(r.message||(id?"Habitat updated.":"Habitat created."));resetHabitat();await loadHabitats();await loadOverview();
  } catch(err){notify(err.message,true);} finally{$("saveHabitat").disabled=false;}
});

async function loadQuestions() {
  $("questionRows").innerHTML='<tr><td colspan="4" class="muted py-5">Loading…</td></tr>';
  try {
    const r=await API.request("/api/admin/quiz-questions");questions=r.data||[];
    $("questionRows").innerHTML=questions.length?questions.map(q=>`
      <tr><td class="min-w-[220px]">${esc(q.question)}</td><td>${esc(q.category)}<div class="muted text-xs">${esc(q.difficulty)}</div></td>
      <td><span class="pill">${q.isActive?"Active":"Inactive"}</span></td>
      <td><div class="flex gap-2"><button class="btn outline text-xs" data-edit-question="${esc(q.id)}">Edit</button>${q.isActive?'<button class="btn danger text-xs" data-disable-question="'+esc(q.id)+'">Deactivate</button>':""}</div></td></tr>`).join("") :
      '<tr><td colspan="4" class="muted py-5">No quiz questions found.</td></tr>';
  } catch(e){$("questionRows").innerHTML='<tr><td colspan="4" class="text-red-400 py-5">'+esc(e.message)+'</td></tr>';}
}
function resetQuestion() {
  $("questionForm").reset();$("questionId").value="";$("questionCategory").value="Wildlife";
  $("questionDifficulty").value="Easy";$("correctIndex").value=1;$("questionActive").checked=true;
  $("saveQuestion").textContent="Save question";
}
function editQuestion(id) {
  const q=questions.find(x=>x.id===id);if(!q)return;
  $("questionId").value=q.id;$("questionText").value=q.question||"";$("questionCategory").value=q.category||"Wildlife";
  $("questionDifficulty").value=q.difficulty||"Easy";$("questionOptions").value=(q.options||[]).join("\n");
  $("correctIndex").value=(q.correctAnswerIndex??0)+1;$("relatedAnimal").value=q.relatedAnimal||"";
  $("questionExplanation").value=q.explanation||"";$("questionActive").checked=!!q.isActive;
  $("saveQuestion").textContent="Update question";$("questionForm").scrollIntoView({behavior:"smooth",block:"center"});
}
async function deactivateQuestion(id) {
  const q=questions.find(x=>x.id===id);if(!q||!confirm("Deactivate this question? It will no longer appear in new quizzes; historical attempts remain."))return;
  try{const r=await API.request("/api/admin/quiz-questions/"+id,{method:"DELETE"});notify(r.message||"Question deactivated.");await loadQuestions();await loadOverview();}
  catch(e){notify(e.message,true);}
}
$("questionRows").addEventListener("click",e=>{
  const edit=e.target.closest("[data-edit-question]");const del=e.target.closest("[data-disable-question]");
  if(edit)editQuestion(edit.dataset.editQuestion);if(del)deactivateQuestion(del.dataset.disableQuestion);
});
$("questionForm").addEventListener("submit",async e=>{
  e.preventDefault();const id=$("questionId").value;const options=lines("questionOptions");
  const payload={question:$("questionText").value.trim(),category:$("questionCategory").value.trim(),difficulty:$("questionDifficulty").value,options,correctAnswerIndex:Number($("correctIndex").value)-1,relatedAnimal:$("relatedAnimal").value.trim(),explanation:$("questionExplanation").value.trim(),isActive:$("questionActive").checked};
  if(options.length<2||payload.correctAnswerIndex<0||payload.correctAnswerIndex>=options.length){notify("Enter at least two options and a valid correct option number.",true);return;}
  $("saveQuestion").disabled=true;
  try{await API.request(id?"/api/admin/quiz-questions/"+id:"/api/admin/quiz-questions",{method:id?"PUT":"POST",body:JSON.stringify(payload)});notify(id?"Quiz question updated.":"Quiz question created.");resetQuestion();await loadQuestions();await loadOverview();}
  catch(err){notify(err.message,true);}finally{$("saveQuestion").disabled=false;}
});

async function loadAnalytics() {
  try {
    const r=await API.request("/api/admin/quiz-analytics");
    $("averageScore").textContent=(r.averageScore??0)+"%";$("completedAttempts").textContent=r.totalCompleted??0;
    const rows=r.categoryBreakdown||[];
    $("analyticsRows").innerHTML=rows.length?rows.map(x=>`<tr><td>${esc(x.category)}</td><td>${x.attempts}</td><td>${x.averageScore}%</td></tr>`).join(""):'<tr><td colspan="3" class="muted py-4">No completed quiz attempts recorded yet.</td></tr>';
  } catch(e){$("analyticsRows").innerHTML='<tr><td colspan="3" class="text-red-400 py-4">'+esc(e.message)+'</td></tr>';}
}

async function loadChatAnalytics() {
  try {
    const r=await API.request("/api/admin/chatbot-analytics");
    $("chatRequests").textContent=r.totalRequests??0;
    $("chatDuration").textContent=(r.averageDurationMs??0)+" ms";
    const features=r.byFeature||[];
    $("chatFeatureRows").innerHTML=features.length?features.map(x=>`<tr><td>${esc(x.feature)}</td><td>${x.requests}</td><td>${x.averageDurationMs} ms</td></tr>`).join(""):'<tr><td colspan="3" class="muted py-4">No chatbot requests recorded in this period yet.</td></tr>';
    const modes=r.byMode||[];
    $("chatModeRows").innerHTML=modes.length?modes.map(x=>`<span class="pill">${esc(x.mode)} · ${x.requests}</span>`).join(""):'<span class="muted text-sm">No chat-mode data yet.</span>';
  } catch(e) {
    $("chatFeatureRows").innerHTML='<tr><td colspan="3" class="text-red-400 py-4">'+esc(e.message)+'</td></tr>';
  }
}

$("refreshChatAnalytics").addEventListener("click",loadChatAnalytics);
$("resetHabitat").addEventListener("click",resetHabitat);
$("resetQuestion").addEventListener("click",resetQuestion);
$("checkHealth").addEventListener("click",checkHealth);
$("refreshAnalytics").addEventListener("click",loadAnalytics);
$("logout").addEventListener("click",()=>{API.logout();location.href="account.html";});
(async()=>{if(await authorize()){await Promise.all([loadOverview(),loadHabitats(),loadQuestions(),loadAnalytics(),loadChatAnalytics()]);await checkHealth();}})();


// -----------------------------------------
// READ-ONLY CONTENT EXPORTS
// -----------------------------------------
function downloadExport(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  let textValue = Array.isArray(value) ? value.join(" | ") : (value ?? "");
  if (typeof textValue === "object") textValue = JSON.stringify(textValue);
  textValue = String(textValue);
  // Prevent spreadsheet formula execution when an exported value is opened in Excel.
  if (/^[\\s]*[=+@\\-]/.test(textValue)) textValue = "'" + textValue;
  return '"' + textValue.replace(/"/g, '""') + '"';
}

function toCsv(rows, columns) {
  const header = columns.map(column => csvCell(column.label)).join(",");
  const body = rows.map(row => columns.map(column => csvCell(row[column.key])).join(","));
  return [header, ...body].join("\\r\\n");
}

async function fetchExportData() {
  const [animalResult, habitatResult, questionResult] = await Promise.all([
    API.request("/api/admin/animals"),
    API.request("/api/admin/habitats"),
    API.request("/api/admin/quiz-questions")
  ]);
  return {
    animals: animalResult.data || [],
    habitats: habitatResult.data || [],
    quizQuestions: questionResult.data || []
  };
}

async function runExport(buttonId, filename, exporter) {
  const button = $(buttonId);
  const previousText = button.textContent;
  button.disabled = true;
  button.textContent = "Preparing…";
  $("exportStatus").textContent = "Fetching content using your administrator session…";
  try {
    await exporter();
    $("exportStatus").textContent = "Export created: " + filename;
  } catch (error) {
    $("exportStatus").textContent = "Export failed: " + (error.message || "Unable to retrieve content.");
    notify("Export failed: " + (error.message || "Unknown error."), true);
  } finally {
    button.disabled = false;
    button.textContent = previousText;
  }
}

$("exportBackup").addEventListener("click", () => runExport("exportBackup", "wildsphere-content-backup.json", async () => {
  const data = await fetchExportData();
  const backup = {
    application: "WildSphere",
    backupType: "content-only",
    exportedAtUtc: new Date().toISOString(),
    recordCounts: {
      animals: data.animals.length,
      habitats: data.habitats.length,
      quizQuestions: data.quizQuestions.length
    },
    ...data
  };
  downloadExport("wildsphere-content-backup.json", JSON.stringify(backup, null, 2), "application/json;charset=utf-8");
}));

$("exportAnimalsCsv").addEventListener("click", () => runExport("exportAnimalsCsv", "wildsphere-animals.csv", async () => {
  const result = await API.request("/api/admin/animals");
  const columns = [
    ["name","Name"],["scientificName","Scientific name"],["category","Category"],
    ["habitat","Habitat"],["region","Region"],["diet","Diet"],
    ["conservationStatus","Conservation status"],["description","Description"],
    ["geographicRange","Geographic range"],["lifespan","Lifespan"],["size","Size"],
    ["weight","Weight"],["behavior","Behavior"],["reproduction","Reproduction"],
    ["adaptations","Adaptations"],["interestingFacts","Interesting facts"],
    ["threats","Threats"],["conservationActions","Conservation actions"],
    ["isExtinct","Extinct"],["isFeatured","Featured"],["imageUrl","Image URL"]
  ].map(([key,label])=>({key,label}));
  downloadExport("wildsphere-animals.csv", "\\uFEFF" + toCsv(result.data || [], columns), "text/csv;charset=utf-8");
}));

$("exportHabitatsCsv").addEventListener("click", () => runExport("exportHabitatsCsv", "wildsphere-habitats.csv", async () => {
  const result = await API.request("/api/admin/habitats");
  const columns = [
    ["name","Name"],["type","Type"],["location","Location"],["climate","Climate"],
    ["description","Description"],["animals","Associated animals"],["threats","Threats"],
    ["conservationActions","Conservation actions"],["imageUrl","Image URL"]
  ].map(([key,label])=>({key,label}));
  downloadExport("wildsphere-habitats.csv", "\\uFEFF" + toCsv(result.data || [], columns), "text/csv;charset=utf-8");
}));

$("exportQuestionsCsv").addEventListener("click", () => runExport("exportQuestionsCsv", "wildsphere-quiz-questions.csv", async () => {
  const result = await API.request("/api/admin/quiz-questions");
  const columns = [
    ["question","Question"],["category","Category"],["difficulty","Difficulty"],
    ["options","Options"],["correctAnswerIndex","Correct answer index (zero-based)"],
    ["explanation","Explanation"],["relatedAnimal","Related animal"],["isActive","Active"]
  ].map(([key,label])=>({key,label}));
  downloadExport("wildsphere-quiz-questions.csv", "\\uFEFF" + toCsv(result.data || [], columns), "text/csv;charset=utf-8");
}));
