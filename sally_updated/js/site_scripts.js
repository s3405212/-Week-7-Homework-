var partnerImages = [
  { src: "images/partnerA.jpg", alt: "Partner A" },
  { src: "images/partnerB.png", alt: "Partner B" },
  { src: "images/partnerC.jpg", alt: "Partner C" },
  { src: "images/partnerD.jpg.jpeg", alt: "Partner D" },
  { src: "images/partnerE.jpg", alt: "Partner E" },
  { src: "images/partnerF.png", alt: "Partner F" }
];

// 建立 Partners 清單
var partnersList = document.getElementById("partners");
if (partnersList) {
  for (var i = 0; i < partnerImages.length; i++) {
    var li = document.createElement("li");
    var img = document.createElement("img");
    img.setAttribute("src", partnerImages[i].src);
    img.setAttribute("alt", partnerImages[i].alt);
    li.appendChild(img);
    partnersList.appendChild(li);
  }
}

// 漢堡選單切換 (學同學 Bootstrap navbar-toggler 的手機選單行為)
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var header = document.querySelector(".main-header");

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      header.classList.toggle("nav-open");
      var expanded = header.classList.contains("nav-open");
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });

    // 點選單連結後自動關閉 (手機體驗)
    var links = header.querySelectorAll(".main-menu a");
    for (var j = 0; j < links.length; j++) {
      links[j].addEventListener("click", function () {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    }
  }
});
