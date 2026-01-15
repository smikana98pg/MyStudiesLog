"use strict";
{
  let studies;
  let sums = 0;

  if (localStorage.getItem("studies") === null) {
    studies = [];
  } else {
    studies = JSON.parse(localStorage.getItem("studies"));
  }

  const inputContent = document.querySelector("#input-content");
  const inputTime = document.querySelector("#input-time");
  const dispContent = document.querySelector("#disp-content");
  const dispTime = document.querySelector("#disp-time");

  // 学習内容の表示
  inputContent.addEventListener("input", () => {
    dispContent.textContent = document.querySelector("#input-content").value;
  });

  // 学習時間の表示
  inputTime.addEventListener("input", () => {
    dispTime.textContent = document.querySelector("#input-time").value;
  });

  const saveStudies = () => {
    localStorage.setItem("studies", JSON.stringify(studies));
  };

  const renderStudy = (study) => {
    const li = document.createElement("li");
    li.textContent = study.content + " " + study.time + "時間";
    const sumTime = document.querySelector("#sum span");
    document.querySelector("#studies").appendChild(li);
    sums += Number(study.time);
    sumTime.textContent = sums;
  };

  const renderStudies = () => {
    studies.forEach((study) => {
      renderStudy(study);
    });
  };

  const clear = () => {
    inputContent.value = "";
    inputTime.value = "";
    dispContent.textContent = "";
    dispTime.textContent = "";
    document.querySelector("#err").textContent = "";
  };

  document.querySelector("#btn").addEventListener("click", () => {
    const study = {
      id: Date.now(),
      content: inputContent.value,
      time: inputTime.value,
    };

    if (!inputContent.value.trim()) {
      err.textContent = "学習内容を入力してください";
      return;
    }

    if (Number(inputTime.value) <= 0) {
      err.textContent = "学習時間は1以上で入力してください";
      return;
    }

    renderStudy(study);
    studies.push(study);
    saveStudies();
    clear();
  });

  renderStudies();
}
