// Prepare an offline copy and a prompt. Files only leave this browser when the visitor shares them.
function offer(blob, name) {
  if (!blob) throw Error("Could not create the download.");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function updatePrompt() {
  const input = $("#brief").value.trim();
  $("#promptText").value = basePrompt + (input ? "\n\nMy priorities and measurements\n" + input : "");
  $("#copied").textContent = "";
}
$("#setup").onclick = () => {
  updatePrompt();
  $("#wizard").showModal();
  $("#wizard").scrollTop = 0;
};
for (const b of all("[data-dismiss]")) b.onclick = () => b.closest("dialog").close();
$("#brief").oninput = updatePrompt;
$("#getFile").onclick = () => {
  saveFile();
  $("#getFile").textContent = "Download Archie.html again";
};
$("#getPrompt").onclick = () => offer(new Blob([$("#promptText").value],{type:"text/plain"}),"Archie prompt.txt");
$("#copy").onclick = async () => {
  const prompt = $("#promptText");
  try {
    await navigator.clipboard.writeText(prompt.value);
    $("#copied").textContent = "Copied. Paste it in Codex.";
  } catch {
    prompt.parentElement.open = true;
    prompt.focus();
    prompt.select();
    $("#copied").textContent = "Select Copy on the highlighted text.";
  }
};

function waitForMedia(video, event) {
  return new Promise((resolve, reject) => {
    const done = ok => {
      clearTimeout(timer);
      video.removeEventListener(event, ready);
      video.removeEventListener("error", failed);
      if (ok) resolve(); else reject(new Error("Unable to read this video."));
    };
    const ready = () => done(true), failed = () => done(false);
    const timer = setTimeout(failed,15000);
    video.addEventListener(event, ready);
    video.addEventListener("error", failed);
  });
}

async function frameSheet(file, output) {
  const video = document.createElement("video");
  const url = URL.createObjectURL(file);
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  try {
    const ready = waitForMedia(video,"loadeddata");
    video.src = url;
    await ready;
    if (!Number.isFinite(video.duration) || !video.videoWidth || video.duration <= 0) throw Error("Empty clip");
    const sheet = document.createElement("canvas");
    const ctx = sheet.getContext("2d");
    const portrait = video.videoHeight > video.videoWidth;
    const columns = portrait ? 4 : 2, w = portrait ? 520 : 960, h = portrait ? 880 : 555;
    const scale = Math.min(w / video.videoWidth, h / video.videoHeight);
    const width = video.videoWidth * scale, height = video.videoHeight * scale;
    sheet.width = (w+20)*columns;
    sheet.height = (h+66)*8/columns;
    ctx.fillStyle = "#faf8f2";
    ctx.fillRect(0,0,sheet.width,sheet.height);
    ctx.fillStyle = "#1f463c";
    ctx.font = "bold 25px sans-serif";
    for (let i=0; i<8; i++) {
      output.textContent = "Reading frame " + (i+1) + " of 8…";
      const time = video.duration * (0.02 + 0.96*i/7);
      const moved = waitForMedia(video,"seeked");
      video.currentTime = time;
      await moved;
      const x = i%columns * (w+20) + 10, y = Math.floor(i/columns)*(h+66)+10;
      ctx.drawImage(video,x+(w-width)/2,y+(h-height)/2,width,height);
      ctx.fillText("View " + (i+1) + "   /   " + time.toFixed(1) + " s",x,y+h+35);
    }
    const save = document.createElement("button");
    save.textContent = "Save 8 views as JPG";
    save.onclick = () => sheet.toBlob(img => offer(img,"Room views.jpg"),"image/jpeg",.92);
    output.replaceChildren(sheet,save);
  } finally {
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  }
}
$("#clip").onchange = async event => {
  const input = event.target, file = input.files[0];
  if (!file) return;
  const output = $("#filmOutput");
  input.disabled = true;
  output.textContent = "Opening the video locally…";
  try {
    await frameSheet(file, output);
  } catch {
    output.textContent = "This clip could not be read. Try another format or use photos from opposite corners.";
  } finally {
    input.value = "";
    input.disabled = false;
  }
};
