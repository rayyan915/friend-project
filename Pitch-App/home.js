import { db, collection, addDoc, getDocs } from "../Pitch-App/firebase.js";

const nameInput = document.getElementById("name");
const descInput = document.getElementById("desc");
const industrySelect = document.getElementById("industry");
const infoBox = document.getElementById("info");
const output = document.getElementById("output");
const notifyBox = document.getElementById("notify");

function notify(message, type = "success") {
  notifyBox.textContent = message;
  notifyBox.className = `notify ${type} show`;
  setTimeout(() => (notifyBox.className = "notify"), 3000);
}

const industryData = {
  tech: "💻 Technology: AI, automation, and futuristic solutions that shape our digital tomorrow.",
  education: "🎓 Education: Empowering learning through smart tools and mentorship.",
  health: "🏥 Health: Intelligent diagnostics and personalized well-being for everyone.",
  finance: "💰 Finance: Secure, data-driven, and smart financial innovation.",
  ecommerce: "🛒 E-commerce: Reinventing how we shop and sell in the digital world.",
  entertainment: "🎬 Entertainment: Creativity, media, and immersive experiences.",
  other: "🌍 Custom: Unique and creative ideas beyond traditional industries!"
};

industrySelect.addEventListener("change", e => {
  const val = e.target.value;
  infoBox.style.display = val ? "block" : "none";
  infoBox.textContent = industryData[val] || "";
});

const randomChoice = arr => arr[Math.floor(Math.random() * arr.length)];

function generatePitch(name, desc, industry) {
  const opener = [
    `🚀 ${name} is a bold step forward in ${industry}, focused entirely on ${desc}.`,
    `✨ With a clear focus on ${desc}, ${name} aims to redefine the ${industry} space.`,
    `${name} emerges with one goal — to innovate ${industry} through ${desc}.`
  ];
  const middle = [
    `By embracing AI and smart systems, it transforms ${desc} into real-world solutions that connect creativity and technology.`,
    `${name} uses intelligent design and deep understanding of ${industry} trends to make ${desc} more accessible and efficient.`,
    `The project focuses deeply on ${desc}, ensuring every innovation stays true to its core purpose.`
  ];
  const close = [
    `🌟 In essence, ${name} isn’t just another startup — it’s a movement dedicated to ${desc} and reshaping the ${industry} world.`,
    `💡 This vision ensures that ${desc} remains at the center of meaningful innovation.`,
    `🔥 ${name} stays focused, making ${desc} the driver of the next ${industry} revolution.`
  ];

  const taglineList = {
    tech: "Empowering the digital future 💻",
    education: "Smarter learning for smarter minds 📘",
    health: "Healing through innovation 💊",
    finance: "Smart money, smarter world 💰",
    ecommerce: "Shop smart. Live easy 🛒",
    entertainment: "Where creativity meets experience 🎬",
    other: "Innovating without limits 🌍"
  };

  const tagline = taglineList[industry] || taglineList.other;

  return {
    tagline,
    pitch: `${randomChoice(opener)}\n\n${randomChoice(middle)}\n\n${randomChoice(close)}`
  };
}

document.getElementById("generate").addEventListener("click", async () => {
  const name = nameInput.value.trim();
  const desc = descInput.value.trim();
  const ind = industrySelect.value;
  if (!name || !desc || !ind) return notify("Please fill all fields!", "error");

  const data = generatePitch(name, desc, ind);
  const finalPitch = `🎯 ${data.tagline}\n\n${data.pitch}`;
  output.innerHTML = `<p class="typing"></p>`;
  typeText(output.querySelector(".typing"), finalPitch, 10);

  try {
    await addDoc(collection(db, "pitches"), {
      name, desc, industry: ind, ...data, time: new Date().toISOString()
    });
    notify("AI-style pitch generated ✅", "success");
  } catch {
    notify("Error saving pitch ❌", "error");
  }
});

function typeText(el, text, speed = 15) {
  el.innerHTML = "";
  let i = 0;
  const typing = setInterval(() => {
    el.innerHTML += text[i];
    i++;
    if (i >= text.length) clearInterval(typing);
  }, speed);
}

document.getElementById("showAll").addEventListener("click", async () => {
  output.innerHTML = "<p>Loading...</p>";
  const snap = await getDocs(collection(db, "pitches"));
  if (snap.empty) return (output.innerHTML = "<p>No saved pitches yet.</p>");
  output.innerHTML = "";
  snap.forEach(d => {
    const x = d.data();
    output.innerHTML += `
      <div style="margin-bottom:15px;">
        <strong>${x.name}</strong> (${x.industry})<br>
        <em>${x.tagline}</em><br>
        <p>${x.pitch.replace(/\n/g, "<br>")}</p>
        <hr>
      </div>`;
  });
  notify("All saved pitches loaded 📜");
});
