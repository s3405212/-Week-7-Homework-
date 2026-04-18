$(document).ready(function () {

  /* Open lightbox when a cliff card image is clicked */
  $('.cliff-card img').click(function () {

    // Show backdrop with fade
    $('.backdrop').animate({ 'opacity': '.55' }, 300, 'linear').css('display', 'block');

    // Show the lightbox box
    $('.box').fadeIn();

    // Clear any previously loaded image inside box (keep the close button)
    $('.box img').remove();
    $('.box .caption').remove();

    // Clone the clicked image and append into box
    var $clonedImg = $(this).clone();
    $('.box').append($clonedImg);

    // Also show the alt text as a caption
    var altText = $(this).attr('alt');
    $('.box').append('<p class="caption">' + altText + '</p>');

  });

  /* Close lightbox when X or backdrop is clicked */
  $('.close, .backdrop').click(function () {
    $('.backdrop').animate({ 'opacity': '0' }, 300, 'linear', function () {
      $('.backdrop').css('display', 'none');
    });
    $('.box').fadeOut();
  });

});