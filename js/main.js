(function () {
  // Data de hoje (dd/mm/aaaa)
  var d = new Date();
  var hoje = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoje; });

  // Checkout por kit (links de produto da CartPanda), mantendo UTMs e o que a UTMify acrescentar
  var CHECKOUT = {
    "1": "/checkout/214715684:1",
    "2": "/checkout/215035282:1",
    "3": "/checkout/215041013:1"
  };
  var btn = document.getElementById("btn-comprar");
  function kitAtual() {
    var r = document.querySelector('input[name="kit"]:checked');
    return r ? r.value : "2";
  }
  function urlCheckout(kit) {
    var u = new URL(btn.href);
    u.pathname = CHECKOUT[kit] || CHECKOUT["2"];
    var q = new URLSearchParams(window.location.search);
    q.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    return u.toString();
  }
  var kitImg = document.getElementById("kit-img");
  var kitAlt = { "1": "1 ArPlus 3 em 1", "2": "Kit com 2 ArPlus 3 em 1", "3": "Kit com 3 ArPlus 3 em 1" };
  ["1", "2", "3"].forEach(function (n) { var im = new Image(); im.src = "media/kit" + n + ".jpg"; });
  function atualiza() {
    var kit = kitAtual();
    if (btn) btn.href = urlCheckout(kit);
    if (kitImg && kitAlt[kit]) { kitImg.src = "media/kit" + kit + ".jpg"; kitImg.alt = kitAlt[kit]; }
    var tag = document.getElementById("kit-tag"), res = document.getElementById("kit-resumo");
    var TAG = { "1": "", "2": "+ Película grátis", "3": "+ 2 brindes grátis" };
    var RES = { "1": "1 ArPlus", "2": "2 ArPlus + película solar transparente", "3": "3 ArPlus + película solar transparente + ventilador portátil" };
    if (tag) { tag.textContent = TAG[kit]; tag.hidden = !TAG[kit]; }
    if (res) { res.innerHTML = "Você recebe: <b>" + RES[kit] + "</b>"; }
    document.querySelectorAll(".kit").forEach(function (k) {
      var i = k.querySelector("input");
      k.classList.toggle("is-on", !!(i && i.checked));
    });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", atualiza); });
  if (btn) btn.addEventListener("click", function () { btn.href = urlCheckout(kitAtual()); });
  atualiza();

  // Vídeos em loop: só tocam quando estão na tela (economiza dados no celular)
  var vids = document.querySelectorAll("video.loop");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); }
      });
    }, { rootMargin: "200px 0px" });
    vids.forEach(function (v) { io.observe(v); });
  }
})();
