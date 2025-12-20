const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

let leadStep = 0;
let lead = {};

chatBox.innerHTML = localStorage.getItem("chatHistory") || "";

function saveChat(){
  localStorage.setItem("chatHistory", chatBox.innerHTML);
}

function timeNow(){
  return new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
}

function toggleDark(){
  document.body.classList.toggle("dark");
}

function smartReply(text){
  text = text.toLowerCase();

  if(text.includes("hi") || text.includes("hello"))
    return "Hello 👋 Welcome to Inspire Yourself AI. How can I help you?";

  if(text.includes("services"))
    return "We offer AI chatbots, website automation and WhatsApp integration.";

  if(text.includes("price") || text.includes("cost"))
    return "Our pricing starts from ₹9,999 depending on features.";

  if(text.includes("demo")){
    leadStep = 1;
    return "Sure 🙂 Please tell me your name.";
  }

  if(text.includes("contact"))
    return "You can contact us at 8801536384.";

  if(text.includes("location"))
    return "We are based in Hyderabad.";

  return "Thank you for reaching out. Our team will contact you shortly.";
}

function leadFlow(text){
  if(leadStep === 1){
    lead.name = text;
    leadStep = 2;
    return "Thanks 👍 Please share your phone number.";
  }

  if(leadStep === 2){
    lead.phone = text;
    leadStep = 0;
    localStorage.setItem("lead", JSON.stringify(lead));
    return `Thank you ${lead.name}! Our team will contact you soon.`;
  }

  return null;
}

function sendMessage(){
  const text = input.value.trim();
  if(!text) return;

  const id = Date.now();

  chatBox.innerHTML += `
    <div class="msg user">
      ${text}
      <div class="time">${timeNow()} <span id="t${id}" class="ticks">✔✔</span></div>
    </div>
  `;

  input.value = "";
  saveChat();
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(()=>{
    document.getElementById(`t${id}`)?.classList.add("seen");
    saveChat();
  },1500);

  const typing = document.createElement("div");
  typing.className = "msg bot typing";
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatBox.appendChild(typing);

  setTimeout(()=>{
    typing.remove();
    const reply = leadFlow(text) || smartReply(text);
    chatBox.innerHTML += `
      <div class="msg bot">
        ${reply}
        <div class="time">${timeNow()}</div>
      </div>
    `;
    saveChat();
    chatBox.scrollTop = chatBox.scrollHeight;
  },1200);
}

sendBtn.onclick = sendMessage;
input.addEventListener("keypress", e=>{
  if(e.key === "Enter") sendMessage();
});
