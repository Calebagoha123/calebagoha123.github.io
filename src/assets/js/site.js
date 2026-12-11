(() => {
  "use strict";

  const emailLink = document.querySelector("[data-mail-user]");
  if (emailLink) {
    emailLink.href = "mailto:" + emailLink.dataset.mailUser + "@" + emailLink.dataset.mailDomain;
    emailLink.hidden = false;
  }
})();
