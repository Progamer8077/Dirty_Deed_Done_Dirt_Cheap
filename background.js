chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
 if(msg.type!=="GLA_GEMINI") return;
 (async()=>{
  const settings=await chrome.storage.local.get(["apiKey","model"]);
  if(!settings.apiKey) throw new Error("Add your Gemini API key in the extension popup.");
  const model=settings.model||"gemini-3.5-flash-lite";
  const url=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const prompt=[
   "You are helping explain an UNGRADED practice question.",
   "Choose the most defensible answer from the supplied options.",
   "Return ONLY valid JSON with keys: option (one-based integer), explanation (short string).",
   "If the question is ambiguous or insufficient, return option 0 and explain why.",
   "",
   "QUESTION:\n"+msg.question,
   "OPTIONS:\n"+msg.options.map((x,i)=>`${i+1}. ${x}`).join("\n")
  ].join("\n");
  const res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":settings.apiKey},
   body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.1,responseMimeType:"application/json"}})});
  const data=await res.json();
  if(!res.ok) throw new Error(data?.error?.message||`Gemini API error (${res.status})`);
  const raw=data?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"";
  const parsed=JSON.parse(raw.replace(/^```json\s*/i,"").replace(/```$/,"").trim());
  sendResponse({ok:true,answer:parsed});
 })().catch(e=>sendResponse({ok:false,error:e.message}));
 return true;
});
