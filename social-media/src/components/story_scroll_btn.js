function checkBtnVisibility(lscrlbtn, rscrlbtn, scrlcntnr) {
  const scrollableWidth = scrlcntnr.scrollWidth - scrlcntnr.clientWidth;
  lscrlbtn.style.visibility = scrlcntnr.scrollLeft < 1 ? "hidden" : "visible";
  rscrlbtn.style.visibility = scrlcntnr.scrollLeft == scrollableWidth ? "hidden" : "visible";
}

function scrollBtnLogic() {
  const leftScrlBtn = document.getElementById("lscrlBtn");
  const rightScrlBtn = document.getElementById("rscrlBtn");
  const storiesCntnr = document.getElementById("storiescntnr");

  checkBtnVisibility(leftScrlBtn, rightScrlBtn, storiesCntnr);

  rightScrlBtn.addEventListener("click", () => {
    storiesCntnr.scrollTo({
      left: storiesCntnr.clientWidth - 80,
      behavior: smooth
    })
  })
}

export default scrollBtnLogic;