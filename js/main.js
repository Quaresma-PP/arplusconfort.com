(function () {
  // Data de hoje (dd/mm/aaaa)
  var d = new Date();
  var hoje = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoje; });

  // Checkout por kit, repassando UTMs e demais parâmetros do anúncio
  var CHECKOUT = {
    "1": "https://pagamentosprotegidos.com/checkout?cid=87542511459",
    "2": "https://pagamentosprotegidos.com/checkout?cid=40473648541"
  };
  var btn = document.getElementById("btn-comprar");
  function kitAtual() {
    var r = document.querySelector('input[name="kit"]:checked');
    return r ? r.value : "2";
  }
  function urlCheckout(kit) {
    var base = CHECKOUT[kit] || CHECKOUT["2"];
    var u = new URL(base);
    var q = new URLSearchParams(window.location.search);
    q.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    return u.toString();
  }
  function atualiza() {
    var kit = kitAtual();
    if (btn) btn.href = urlCheckout(kit);
    document.querySelectorAll(".kit").forEach(function (k) {
      var i = k.querySelector("input");
      k.classList.toggle("is-on", !!(i && i.checked));
    });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", atualiza); });
  if (btn) btn.addEventListener("click", function () { btn.href = urlCheckout(kitAtual()); });
  atualiza();

  // Barra fixa: aparece depois do topo e some quando a oferta está na tela
  var sticky = document.getElementById("sticky");
  var oferta = document.getElementById("oferta");
  var visOferta = false;
  function onScroll() {
    var show = window.scrollY > 700 && !visOferta;
    sticky.classList.toggle("on", show);
  }
  if ("IntersectionObserver" in window && oferta) {
    new IntersectionObserver(function (e) { visOferta = e[0].isIntersecting; onScroll(); }, { threshold: 0.15 }).observe(oferta);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
