// 1. 抓到 HTML 裡的圖片、按鈕、文字
const treeImg = document.getElementById("tree-img");
const switchBtn = document.getElementById("switch-btn");
const statusText = document.getElementById("status-text");

// 2. 用一個變數記錄現在是不是開燈（false 代表關燈）
let isOn = false;

// 3. 按下右上角按鈕時執行的動作
switchBtn.addEventListener("click", function () {
  if (isOn === false) {
    // 原本是關燈 -> 變成開燈
    isOn = true;
    treeImg.src = "tree-on.png";
    document.body.style.backgroundColor = "#1c1f2b";
    document.body.style.color = "#fff6d6";
    statusText.textContent = "目前狀態：開燈發光中（點擊右上角 OFF 關燈）";
  } else {
    // 原本是開燈 -> 變回關燈
    isOn = false;
    treeImg.src = "tree-off.png";
    document.body.style.backgroundColor = "#dcdcdc";
    document.body.style.color = "#333333";
    statusText.textContent = "目前狀態：關燈中（點擊右上角 ON 開燈）";
  }
});
