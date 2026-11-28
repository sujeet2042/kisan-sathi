const API_URL = "https://kisan-sathi-6wn6.onrender.com";
const $=id=>document.getElementById(id);
const lang=$("language"), mic=$("mic"), status=$("status"), chat=$("chat");
let recognition=null, listening=false;
const copy={
 "hi-IN":{welcome:"नमस्ते किसान जी!",intro:"अपनी फसल या खेती से जुड़ा सवाल बोलिए।",mic:"बोलने के लिए दबाएँ",ready:"माइक दबाकर अपना सवाल पूछें।",listen:"सुन रहा हूँ... अब बोलिए।",noSpeech:"आवाज़ समझ नहीं आई। कृपया फिर से बोलें या सवाल लिखें।",unsupported:"इस ब्राउज़र में voice input उपलब्ध नहीं है। कृपया सवाल लिखें या Chrome में खोलें।",heard:"आपने पूछा",answer:"Kisan Sathi का सुझाव"},
 "en-IN":{welcome:"Hello, farmer!",intro:"Ask a question about your crop or farm.",mic:"Tap to speak",ready:"Tap the microphone and ask your question.",listen:"Listening... speak now.",noSpeech:"I could not understand that. Please try again or type your question.",unsupported:"Voice input is not available in this browser. Please type your question or use Chrome.",heard:"You asked",answer:"Kisan Sathi suggests"}
};
function setLanguageUI(){let c=copy[lang.value];$("welcome").textContent=c.welcome;$("intro").textContent=c.intro;$("micText").textContent=c.mic;status.textContent=c.ready;$("question").placeholder=lang.value==="hi-IN"?"उदाहरण: गेहूँ के पत्ते पीले हो रहे हैं...":"Example: My wheat leaves are turning yellow...";document.documentElement.lang=lang.value==="hi-IN"?"hi":"en"}
lang.addEventListener("change",setLanguageUI);setLanguageUI();
function addBubble(type,label,text){let empty=chat.querySelector(".empty");if(empty)empty.remove();let d=document.createElement("div");d.className="bubble "+type;let s=document.createElement("small");s.textContent=label;let p=document.createElement("div");p.textContent=text;d.append(s,p);chat.append(d);chat.scrollTop=chat.scrollHeight}
async function askKisanSathi(question) {
  const response = await fetch(`${API_URL}/api/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data.answer;
}
function answerFor(q){
 let x=q.toLowerCase(),hi=lang.value==="hi-IN";
 if(/पीले|yellow|पत्ता|leaves|leaf/.test(x)) return hi?
 "पत्तों का पीला होना कई कारणों से हो सकता है—पानी की कमी या अधिकता, पोषक तत्वों की कमी, जड़ की समस्या या रोग।\n\n1. खेत में पानी जमा है या मिट्टी बहुत सूखी है, यह देखें।\n2. कुछ प्रभावित और स्वस्थ पौधों की तुलना करें।\n3. पत्तों की फोटो और फसल की उम्र नोट करें।\n4. बिना पुष्टि के कीटनाशक या खाद की अधिक मात्रा न डालें।\n\nकौन-सी फसल है और कितने दिन की है?": 
 "Yellow leaves can have several causes, including water stress, nutrient deficiency, root problems or disease.\n\n1. Check whether the soil is waterlogged or very dry.\n2. Compare affected plants with healthy plants.\n3. Note the crop age and take clear photos of affected leaves.\n4. Do not apply extra fertilizer or pesticide without confirming the cause.\n\nWhich crop is it, and how old is it?";
 if(/सिंच|पानी|irrigat|water/.test(x)) return hi?
 "सिंचाई का सही समय फसल, मिट्टी, मौसम और फसल की अवस्था पर निर्भर करता है।\n\n1. मिट्टी की नमी हाथ से जाँचें।\n2. खेत में पानी जमा न होने दें।\n3. तेज गर्मी और तेज हवा में पानी की जरूरत बदल सकती है।\n\nआप कौन-सी फसल उगा रहे हैं और आपका खेत किस प्रकार की मिट्टी का है?":
 "Irrigation timing depends on crop type, soil, weather and growth stage.\n\n1. Check soil moisture before watering.\n2. Avoid waterlogging.\n3. Water needs can change during hot or windy weather.\n\nWhich crop are you growing, and what type of soil do you have?";
 if(/कीट|किड़े|pest|insect|bug/.test(x)) return hi?
 "पहले कीट की सही पहचान करना जरूरी है।\n\n1. पत्तों के ऊपर और नीचे की साफ फोटो लें।\n2. देखें कि कितने पौधे प्रभावित हैं।\n3. कीट का नाम जाने बिना कीटनाशक न छिड़कें।\n4. नजदीकी कृषि विज्ञान केंद्र या कृषि अधिकारी से पुष्टि करें।":
 "Correct pest identification is important before treatment.\n\n1. Take clear photos of the top and underside of affected leaves.\n2. Check how many plants are affected.\n3. Do not spray pesticide before identifying the pest.\n4. Confirm the issue with a local agricultural officer or Krishi Vigyan Kendra.";
 if(/मौसम|बारिश|weather|rain/.test(x)) return hi?
 "इस डेमो में लाइव मौसम डेटा जुड़ा नहीं है, इसलिए मैं आज की बारिश या तापमान की पुष्टि नहीं कर सकता। कृपया स्थानीय मौसम विभाग का पूर्वानुमान देखें। आप अपना जिला बताएँ तो भविष्य के संस्करण में स्थानीय मौसम सुविधा जोड़ी जा सकती है।":
 "Live weather data is not connected in this demo, so I cannot verify today's rain or temperature. Please check the official local weather forecast. A future version can add district-level weather alerts.";
 return hi?
 "मैं आपकी मदद कर सकता हूँ। कृपया फसल का नाम, फसल की उम्र और समस्या के लक्षण बताइए। अगर संभव हो तो प्रभावित पत्तों की फोटो किसी कृषि विशेषज्ञ को भी दिखाएँ।":
 "I can help. Please tell me the crop name, crop age and symptoms. If possible, also show a photo of the affected plants to an agricultural expert.";
}
function speak(text){if(!("speechSynthesis" in window))return;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang=lang.value;u.rate=.92;speechSynthesis.speak(u)}
function submitQuestion(q){q=(q||"").trim();if(!q)return;addBubble("user",copy[lang.value].heard,q);let a=answerFor(q);addBubble("bot",copy[lang.value].answer,a);speak(a);$("question").value=""}
$("askForm").addEventListener("submit",e=>{e.preventDefault();submitQuestion($("question").value)});
$("clear").addEventListener("click",()=>{chat.innerHTML='<div class="empty">आपका सवाल और Kisan Sathi का जवाब यहाँ दिखाई देगा।</div>';if("speechSynthesis"in window)speechSynthesis.cancel()});
document.querySelectorAll(".quick button").forEach(b=>b.addEventListener("click",()=>submitQuestion(lang.value==="hi-IN"?b.dataset.qHi:b.dataset.qEn)));
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){recognition=new SR();recognition.continuous=false;recognition.interimResults=false;recognition.onstart=()=>{listening=true;mic.classList.add("listening");status.textContent=copy[lang.value].listen};recognition.onend=()=>{listening=false;mic.classList.remove("listening");if(status.textContent===copy[lang.value].listen)status.textContent=copy[lang.value].ready};recognition.onerror=()=>{status.textContent=copy[lang.value].noSpeech};recognition.onresult=e=>{let t=e.results[0][0].transcript;status.textContent="";submitQuestion(t)}}
mic.addEventListener("click",()=>{if(!recognition){status.textContent=copy[lang.value].unsupported;return}if(listening){recognition.stop();return}recognition.lang=lang.value;try{recognition.start()}catch(e){status.textContent=copy[lang.value].noSpeech}});
