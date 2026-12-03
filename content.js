(() => {
 if(window.__glaPracticeAssistantLoaded) return;
 window.__glaPracticeAssistantLoaded=true;
 let busy=false, lastQuestionKey="";
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 function panel(){return document.querySelector('[id^="Question_panel_"]:not(.ng-hide)')||document.querySelector('#Question_panel_2026101200186');}
 function readQuestion(){
  const p=panel(); if(!p) return null;
  const qNode=p.querySelector(".question-text");
  const optionNodes=[...p.querySelectorAll(".question .option")];
  const radios=[...p.querySelectorAll('input[type="radio"]')];
  if(!radios.length) return null;
  const question=(qNode?.innerText||p.querySelector('[ng-bind-html*="QuestionAttempt.Question"]')?.innerText||"").trim();
  const options=optionNodes.length?optionNodes.map(n=>n.innerText.trim()):radios.map((r,i)=>r.parentElement?.innerText.trim()||String.fromCharCode(65+i));
  if(!question||options.length!==radios.length) return null;
  const number=(p.innerText.match(/^\s*(\d+)\s*:/)||[])[1]||"";
  return {p,question,options,radios,number,key:question+"|"+options.join("|")};
 }
 function ensurePanel(){
  let box=document.getElementById("gla-practice-assistant-panel");
  if(box) return box;
  box=document.createElement("div"); box.id="gla-practice-assistant-panel";
  box.style.cssText="position:fixed;right:18px;bottom:18px;z-index:2147483647;background:#fff;color:#172033;border:1px solid #cbd5e1;border-radius:12px;padding:12px;width:300px;box-shadow:0 8px 30px #0002;font:13px system-ui";
  box.innerHTML='<div style="font-weight:700;margin-bottom:6px">GLA Practice Assistant</div><div id="gla-pa-status">Ready. Use the extension popup to analyze this question.</div><div id="gla-pa-answer" style="margin-top:7px"></div><button id="gla-pa-run" style="margin-top:9px;padding:7px 10px;border:0;border-radius:7px;background:#2563eb;color:white;cursor:pointer">Analyze question</button>';
  document.body.appendChild(box);
  box.querySelector("#gla-pa-run").addEventListener("click",()=>analyze(true));
  return box;
 }
 function status(t){ensurePanel().querySelector("#gla-pa-status").textContent=t;}
 function showAnswer(t){ensurePanel().querySelector("#gla-pa-answer").textContent=t;}
 async function analyze(fromPopup=false){
  if(busy) return {message:"Already analyzing."};
  const item=readQuestion();
  if(!item) return {message:"I couldn't find a visible MCQ question on this page."};
  busy=true; ensurePanel(); status("Sending question to Gemini…"); showAnswer("");
  try{
   const response=await chrome.runtime.sendMessage({type:"GLA_GEMINI",question:item.question,options:item.options});
   if(!response?.ok) throw new Error(response?.error||"Gemini request failed.");
   const answer=response.answer;
   if(!Number.isInteger(answer.option)||answer.option<1||answer.option>item.radios.length){
    status("No reliable option returned. Review the explanation.");
    showAnswer(answer.explanation||"The question may be ambiguous."); return {message:"Gemini could not choose a reliable option."};
   }
   const letter=String.fromCharCode(64+answer.option);
   status(`Suggested answer: ${letter}`);
   showAnswer(answer.explanation||"No explanation provided.");
   const settings=await chrome.storage.local.get(["autoSelect","autoNext"]);
   if(settings.autoSelect){
    const radio=item.radios[answer.option-1];
    radio.click();
    radio.dispatchEvent(new Event("input",{bubbles:true}));
    radio.dispatchEvent(new Event("change",{bubbles:true}));
    status(`Selected ${letter}. ${answer.explanation||""}`);
    if(settings.autoNext){
     const btn=item.p.querySelector('a[ng-click="SaveAndGetNextQuestion()"]');
     const isFinal=[...item.p.querySelectorAll("span")].some(s=>!s.classList.contains("ng-hide")&&/Final Submit/i.test(s.innerText));
     if(isFinal){status(`Selected ${letter}. Last question detected; stopped before Final Submit.`);}
     else if(btn){await sleep(900);btn.click();status(`Saved ${letter}; waiting for the next question…`);}
     else status(`Selected ${letter}, but Save & Next was not found.`);
    }
   }
   lastQuestionKey=item.key;
   return {message:`Suggested option ${letter}.`};
  }catch(e){status("Error: "+e.message);return {message:"Error: "+e.message};}
  finally{busy=false;}
 }
 chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
  if(msg.type==="GLA_ANALYZE"){analyze(true).then(sendResponse);return true;}
 });
 const observer=new MutationObserver(async()=>{
  const item=readQuestion();
  if(item&&item.key!==lastQuestionKey){
   ensurePanel();
   const settings=await chrome.storage.local.get(["autoSelect","autoNext"]);
   if(settings.autoSelect&&settings.autoNext&&!busy) {await sleep(700);if(readQuestion()?.key===item.key) analyze();}
  }
 });
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true});
 if(readQuestion()) ensurePanel();
})();
