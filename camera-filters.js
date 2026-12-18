const preview = document.getElementById("preview");
const canvas = document.getElementById("renderCanvas");
const canvas = document.getElementById("renderCanvas"); // oswa id ki te nan liy 2 a
const ctx = canvas ? canvas.getContext("2d") : null;
const filtersBar = document.getElementById("filtersBar");
const switchBtn = document.getElementById("switchBtn");
const recordBtn = document.getElementById("recordBtn");
const downloadLink = document.getElementById("downloadLink");

let facingMode = "user";
let currentFilter = "none";
let stream = null;
let mediaRecorder = null;
let recordedChunks = [];

async function startCamera() {
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
  }

  const constraints = {
    audio: true,
    video: {
      facingMode: { ideal: facingMode },
      width: { ideal: 1280 },
      height: { ideal: 720 }
    }
  };

  try {
    stream = await navigator.mediaDevices.getUserMedia(constraints);
    preview.srcObject = stream;
    preview.style.transform = facingMode === "user" ? "scaleX(-1)" : "scaleX(1)";

    preview.onloadedmetadata = () => {
      canvas.width = preview.videoWidth || 720;
      canvas.height = preview.videoHeight || 1280;
      drawFilteredFrame();
    };
  } catch (err) {
    alert("Pa ka ouvri kamera a: " + err.message);
  }
}

function drawFilteredFrame() {
  if (preview.readyState >= 2) {
    ctx.save();
    ctx.filter = currentFilter;
    if (facingMode === "user") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(preview, 0, 0, canvas.width, canvas.height);
    ctx.restore();
  }
  requestAnimationFrame(drawFilteredFrame);
}

if (filtersBar) {
  filtersBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    preview.style.filter = currentFilter;
  });
}

if (switchBtn) {
  switchBtn.addEventListener("click", () => {
    facingMode = facingMode === "user" ? "environment" : "user";
    startCamera();
  });
}

if (recordBtn) {
  recordBtn.addEventListener("click", () => {
    if (!mediaRecorder || mediaRecorder.state === "inactive") {
      recordedChunks = [];
      const canvasStream = canvas.captureStream(30);
      const audioTracks = stream ? stream.getAudioTracks() : [];
      audioTracks.forEach((track) => canvasStream.addTrack(track));

      mediaRecorder = new MediaRecorder(canvasStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        downloadLink.href = url;
        downloadLink.download = "jbhas-video.webm";
        downloadLink.style.display = "inline-block";
      };
      mediaRecorder.start();
      recordBtn.classList.add("recording");
    } else {
      mediaRecorder.stop();
      recordBtn.classList.remove("recording");
    }
  });
}

startCamera();
