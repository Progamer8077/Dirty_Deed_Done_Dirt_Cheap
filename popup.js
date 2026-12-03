const $ = id => document.getElementById(id);
async function load(){
 const s=await chrome.storage.local.get(["apiKey","model","autoSelect","autoNext"]);
 $("key").value=s.apiKey||"";
 $("model").value=s.model||"gemini-3.5-flash-lite";
 $("autoSelect").checked=!!s.autoSelect;
 $("autoNext").checked=!!s.autoNext;
}
$("save").addEventListener("click",async()=>{
 await chrome.storage.local.set({
  apiKey:$("key").value.trim(), model:$("model").value,
  autoSelect:$("autoSelect").checked, autoNext:$("autoNext").checked
 });
 $("status").textContent="Settings saved.";
});
$("analyze").addEventListener("click",async()=>{
 const s=await chrome.storage.local.get(["apiKey"]);
 if(!s.apiKey){$("status").textContent="Add your Gemini API key and save settings first.";return;}
 const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
 if(!tab?.id){$("status").textContent="No active tab found.";return;}
 $("status").textContent="Analyzing current question…";
 try{
  const result=await chrome.tabs.sendMessage(tab.id,{type:"GLA_ANALYZE"});
  $("status").textContent=result?.message||"Request sent.";
 }catch(e){$("status").textContent="Quiz page not detected. Open a quiz question on student.glauniversity.in and try again.";}
});
load();
