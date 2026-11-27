
const reaction = document.getElementById("reaction");
const touchBtn = document.getElementById("touchBtn");
const affectionValue = document.getElementById("affectionValue");
const progressFill = document.getElementById("progressFill");
const mood = document.getElementById("mood");

const messages = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

let affection = Number(localStorage.getItem("nekokoi-affection")) || 0;

const touchReplies = [
  "М-мяу?! Неожиданно... Но мне понравилось 💜",
  "Х-хватит меня смущать! ...Хотя можешь ещё.",
  "Ушки?! Только осторожнее с ушками!",
  "Хи-хи... Ты сегодня особенно ласковый.",
  "Я вовсе не мурлычу! Это тебе показалось!"
];

const chatReplies = [
  "Правда? Расскажи мне ещё! 💜",
  "М-м... Я внимательно слушаю.",
  "Хи-хи, ты умеешь меня удивлять!",
  "Э-э?! Не говори такое внезапно!",
  "Мне нравится с тобой разговаривать...",
  "Ня~ Давай побудем вместе ещё немного!",
  "Хм! А я думала, ты обо мне забыл..."
];

function updateAffection() {
  affectionValue.textContent = affection;
  progressFill.style.width = Math.min(affection, 100) + "%";

  localStorage.setItem("nekokoi-affection", affection);

  if (affection >= 50) {
    mood.textContent = "💕 Настроение: влюблённое";
  } else if (affection >= 20) {
    mood.textContent = "💜 Настроение: счастливое";
  } else {
    mood.textContent = "💜 Настроение: хорошее";
  }
}

function randomReply(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function addMessage(text, className) {
  const message = document.createElement("p");
  message.className = className;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

touchBtn.addEventListener("click", () => {
  affection = Math.min(100, affection + 2);
  updateAffection();

  reaction.textContent = randomReply(touchReplies);

  touchBtn.textContent = "Ещё раз! 🐾";

  setTimeout(() => {
    touchBtn.textContent = "Погладить 🐾";
  }, 1200);
});

function sendMessage() {
  const text = messageInput.value.trim();

  if (!text) return;

  addMessage(text, "user-message");
  messageInput.value = "";

  affection = Math.min(100, affection + 1);
  updateAffection();

  setTimeout(() => {
    const reply = randomReply(chatReplies);
    addMessage(reply, "nekko-message");
    reaction.textContent = reply;
  }, 600);
}

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

updateAffection();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((error) => {
        console.error("Ошибка регистрации Service Worker:", error);
      });
  });
}

