// ===== Plain JavaScript part =====
// Put the current year in the footer. (No jQuery here, to show both styles.)
document.getElementById("year").textContent = new Date().getFullYear();

// ===== jQuery part =====
// $(document).ready(...) means: "run this code after the page has loaded".
$(document).ready(function () {

  // 1. Phone menu: click the button -> show or hide the menu list.
  $("#menu-btn").click(function () {
    $("#nav-links").toggleClass("open");
  });

  // 2. Make the main content fade in slowly when the page opens.
  $("main").hide().fadeIn(700);

  // 3. Skill tags (resume page): hide them, then show them one by one.
  //    i is the number of the tag (0, 1, 2...). delay(i * 250) makes each one wait a bit longer.
  $(".chips span").hide().each(function (i) {
    $(this).delay(i * 250).fadeIn(400);
  });

  // 4. Back-to-top button: show it only after the user scrolls down.
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $("#top-btn").fadeIn();
    } else {
      $("#top-btn").fadeOut();
    }
  });
  $("#top-btn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);   // smooth scroll up
  });

  // 5. Print button on the resume page.
  $("#print-btn").click(function () {
    window.print();
  });
});
