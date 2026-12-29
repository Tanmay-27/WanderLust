const taxSwitch = document.getElementById("taxSwitch");
taxSwitch.addEventListener("click", () => {
  let taxinfo = document.getElementsByClassName("taxinfo");
  for (info of taxinfo) {
    if (info.style.display != "inline") {
      info.style.display = "inline";
    } else {
      info.style.display = "none";
    }
  }
});
