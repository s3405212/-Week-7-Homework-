$(document).ready(function () {

  // 找到 tbody 裡所有 td，排除 "Not Available" 和第一欄
  $("tbody td").each(function () {
    if ($(this).text().trim() !== "Not Available" && $(this).index() !== 0) {
      $(this).addClass("selectable");
    }
  });

  // 點擊 selectable 的格子
  $("tbody td.selectable").on("click", function () {
    $(this).toggleClass("selected");

    var content = $(this).text().trim();

    // 用 index() 找欄位，再用 eq() 找對應的 thead th
    var colIndex = $(this).index();
    var cliffName = $("thead tr th").eq(colIndex).text();

    if ($(this).hasClass("selected")) {
      $('#displaySelected').css("visibility", "visible");
      $('#displaySelected').css("margin-top", "2em");
      $('#result').append('<p>' + content + ' <span style="background-color:#e8f0d8; padding:2px 6px;">at ' + cliffName + '</span></p>');
    } else {
      $('#result p:contains(' + content + ')').remove();

      if ($('#result').has('p').length == false) {
        $('#displaySelected').css("visibility", "hidden");
        $('#displaySelected').css("margin-top", "0");
      }
    }
  });

  // Get Info 按鈕 (學同學 modal 的 getInfoBtn 行為)
  $('#getInfoBtn').on('click', function () {
    var count = $('#result p').length;
    var email = $('#inquireEmail').val().trim();

    if (count === 0) {
      alert("Please select at least one activity first.");
      return;
    }

    if (email === "") {
      alert("Please enter your email so we can send you info.");
      $('#inquireEmail').focus();
      return;
    }

    alert("Info request sent for " + count + " selected activity/activities to " + email + "!");

    // 清空選取狀態 + 隱藏顯示區
    $("tbody td.selected").removeClass("selected");
    $('#result').find('p').remove();
    $('#inquireEmail').val('');
    $('#displaySelected').css("visibility", "hidden");
    $('#displaySelected').css("margin-top", "0");
  });

});
