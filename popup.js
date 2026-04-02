document.getElementById("readBtn").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        const selectedText = window.getSelection().toString();
        const speech = new SpeechSynthesisUtterance(selectedText);
        window.speechSynthesis.speak(speech);
      },
    });
  });
});