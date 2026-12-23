// Sets light or dark before the page is drawn. Kept as a file so the security policy can block all inline scripts.
(function () {
  var t; try { t = localStorage.getItem('theme') } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  document.documentElement.dataset.theme = t
})()
