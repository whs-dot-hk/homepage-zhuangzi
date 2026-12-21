(function () {
  "use strict";

  var audioEl = new Audio();
  audioEl.preload = "none";

  var currentBtn = null;
  var currentCard = null;
  var playAllActive = false;
  var playQueue = [];
  var queueIndex = -1;
  var speeds = [1.0, 0.85, 1.2];
  var speedIdx = 0;

  var playAllBtn = document.getElementById("play-all-btn");
  var speedBtn = document.getElementById("speed-toggle-btn");
  var jyutpingBtn = document.getElementById("jyutping-toggle-btn");
  var transBtn = document.getElementById("trans-toggle-btn");
  var statusEl = document.getElementById("audio-status-text");
  var readerRoot = document.getElementById("sentence-reader-list");

  function getAllButtons() {
    if (!readerRoot) return [];
    return Array.prototype.slice.call(readerRoot.querySelectorAll(".sent-play-btn"));
  }

  function updateStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function clearActiveState() {
    if (currentBtn) {
      currentBtn.classList.remove("is-playing");
      var label = currentBtn.querySelector(".sent-play-label");
      var icon = currentBtn.querySelector(".sent-play-icon");
      if (icon) icon.textContent = "▶";
      if (label) label.textContent = "粵語";
    }
    if (currentCard) {
      currentCard.classList.remove("is-active-sentence");
    }
    currentBtn = null;
    currentCard = null;
  }

  function stopPlayback() {
    playAllActive = false;
    queueIndex = -1;
    audioEl.pause();
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
    clearActiveState();
    if (playAllBtn) {
      playAllBtn.classList.remove("is-playing");
      playAllBtn.innerHTML = '<span aria-hidden="true">▶</span> 全篇連續朗讀';
    }
    updateStatus("點擊任何一句「▶ 粵語」或「全篇連續朗讀」收聽廣東話發音");
  }

  function fallbackWebSpeech(text, onEnd) {
    if (!window.speechSynthesis) {
      onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-HK";
    u.rate = speeds[speedIdx];
    var voices = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < voices.length; i++) {
      if (/zh-HK|yue/i.test(voices[i].lang)) {
        u.voice = voices[i];
        break;
      }
    }
    u.onend = onEnd;
    u.onerror = onEnd;
    window.speechSynthesis.speak(u);
  }

  function playSentenceButton(btn, fromQueue) {
    if (!btn) return;
    if (currentBtn === btn && !audioEl.paused && !fromQueue) {
      stopPlayback();
      return;
    }

    clearActiveState();
    currentBtn = btn;
    currentCard = btn.closest(".sentence-card");
    var src = btn.getAttribute("data-audio");
    var idx = btn.getAttribute("data-idx");
    var total = btn.getAttribute("data-total");
    var zhText = btn.getAttribute("data-zh") || "";

    btn.classList.add("is-playing");
    var icon = btn.querySelector(".sent-play-icon");
    var label = btn.querySelector(".sent-play-label");
    if (icon) icon.textContent = "■";
    if (label) label.textContent = "停止";

    if (currentCard) {
      currentCard.classList.add("is-active-sentence");
      if (fromQueue) {
        var rect = currentCard.getBoundingClientRect();
        if (rect.top < 110 || rect.bottom > window.innerHeight - 60) {
          currentCard.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }

    updateStatus("正在以粵語朗讀：第 " + idx + " / " + total + " 句（" + speeds[speedIdx].toFixed(2).replace(/\.00$/, ".0") + "×）");

    audioEl.src = src;
    audioEl.playbackRate = speeds[speedIdx];
    var playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(function () {
        fallbackWebSpeech(zhText, handleEnded);
      });
    }
  }

  function handleEnded() {
    if (playAllActive && queueIndex + 1 < playQueue.length) {
      queueIndex += 1;
      playSentenceButton(playQueue[queueIndex], true);
    } else {
      stopPlayback();
    }
  }

  audioEl.addEventListener("ended", handleEnded);
  audioEl.addEventListener("error", function () {
    if (currentBtn) {
      var zhText = currentBtn.getAttribute("data-zh") || "";
      fallbackWebSpeech(zhText, handleEnded);
    } else {
      stopPlayback();
    }
  });

  if (readerRoot) {
    readerRoot.addEventListener("click", function (e) {
      var btn = e.target.closest(".sent-play-btn");
      if (!btn) return;
      playAllActive = false;
      if (playAllBtn) {
        playAllBtn.classList.remove("is-playing");
        playAllBtn.innerHTML = '<span aria-hidden="true">▶</span> 全篇連續朗讀';
      }
      playSentenceButton(btn, false);
    });
  }

  if (playAllBtn) {
    playAllBtn.addEventListener("click", function () {
      if (playAllActive) {
        stopPlayback();
        return;
      }
      playQueue = getAllButtons();
      if (!playQueue.length) return;
      playAllActive = true;
      queueIndex = 0;
      playAllBtn.classList.add("is-playing");
      playAllBtn.innerHTML = '<span aria-hidden="true">■</span> 停止全篇朗讀';
      playSentenceButton(playQueue[0], true);
    });
  }

  if (speedBtn) {
    speedBtn.addEventListener("click", function () {
      speedIdx = (speedIdx + 1) % speeds.length;
      var s = speeds[speedIdx];
      var txt = s === 1.0 ? "1.0×" : s + "×";
      speedBtn.textContent = "語速：" + txt;
      audioEl.playbackRate = s;
    });
  }

  if (jyutpingBtn && readerRoot) {
    jyutpingBtn.addEventListener("click", function () {
      var hidden = readerRoot.classList.toggle("hide-jyutping");
      jyutpingBtn.setAttribute("aria-pressed", hidden ? "false" : "true");
      jyutpingBtn.textContent = hidden ? "粵拼：已隱藏" : "粵拼：顯示中";
    });
  }

  if (transBtn && readerRoot) {
    transBtn.addEventListener("click", function () {
      var hidden = readerRoot.classList.toggle("hide-translation");
      transBtn.setAttribute("aria-pressed", hidden ? "false" : "true");
      transBtn.textContent = hidden ? "白話譯解：已隱藏" : "白話譯解：顯示中";
    });
  }
})();
