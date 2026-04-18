function currentTime() {
  var d = new Date();

  var hr = d.getHours();
  var min = d.getMinutes();
  var sec = d.getSeconds();
  var ampm;

  if (sec < 10) sec = "0" + sec;
  if (min < 10) min = "0" + min;

  if (hr == 0) {
    hr = 12;
    ampm = "AM";
  } else if (hr < 12) {
    ampm = "AM";
  } else if (hr == 12) {
    ampm = "PM";
  } else {
    hr = hr - 12;
    ampm = "PM";
  }

  var userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  var timezone = "";

  if (userTimeZone === "America/Los_Angeles") timezone = "PT";
  else if (userTimeZone === "America/Denver") timezone = "MT";
  else if (userTimeZone === "America/Chicago") timezone = "CT";
  else if (userTimeZone === "America/New_York") timezone = "ET";
  else timezone = userTimeZone;

  document.getElementById("clock").innerText = hr + ":" + min + ":" + sec + " " + ampm + " " + timezone;
}

currentTime();
setInterval(currentTime, 1000);