$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_close = $("#close");
  var balloonContainer = $("#balloonContainer");

  // Your balloon image - CHANGE THIS TO YOUR IMAGE PATH
  var balloonImage = "cat-yellow-flowers.jpg";

  envelope.click(function () {
    openEnvelope();
  });

  btn_open.click(function () {
    openEnvelope();
  });

  btn_close.click(function () {
    closeEnvelope();
  });

  function openEnvelope() {
    envelope.addClass("open").removeClass("close");
    createBalloons();
  }

  function closeEnvelope() {
    envelope.addClass("close").removeClass("open");
    balloonContainer.empty();
  }

  function createBalloons() {
    balloonContainer.empty();
    
    for (var i = 0; i < 20; i++) {
      var left = Math.random() * 100;
      var delay = Math.random() * 2;
      var duration = 4 + Math.random() * 4;
      var swayDuration = 2 + Math.random() * 2;
      var size = 40 + Math.random() * 60;

      var balloon = $("<img>")
        .attr("src", balloonImage)
        .attr("alt", "balloon")
        .addClass("balloon")
        .css({
          left: left + "%",
          width: size + "px",
          height: "auto",
          "--delay": delay + "s",
          "--duration": duration + "s",
          "--sway": swayDuration + "s"
        });

      balloonContainer.append(balloon);
    }

    // Clear balloons after animations complete
    setTimeout(function () {
      balloonContainer.empty();
    }, 10000);
  }
});
