// Joins the two halves of the email address (set in _data/profile.yml) into a link.
document.querySelectorAll('[data-email-name]').forEach(function (place) {
  var address = place.dataset.emailName + '@' + place.dataset.emailDomain;
  var link = document.createElement('a');
  link.href = 'mailto:' + address;
  link.textContent = address;
  place.replaceWith(link);
});
