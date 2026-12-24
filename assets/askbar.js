/* RECOV LAB 의뢰 띠 — 어느 화면에서든 한 번에 의뢰로 간다.
   첫 화면: 아래 Contact 양식으로 / 작업 상세: 그 작업을 꼬리표(?ref=)로 달고 의뢰 양식으로.
   작업 목록(이름 · 사진 · 미리 고를 작업 종류)은 여기 한곳에만 둔다. */
(function () {
  'use strict';
  var KIND = { design: '제품 디자인', mech: '기구설계', sample: '샘플 제작 (3D 프린팅)', make: '가공 · 소량 생산' };
  var WORKS = {
    boneul:    { name: '나주 서문 석등 무드등',            img: 'img/lant_case.jpg?v=4',      kinds: [KIND.design, KIND.sample] },
    hexatrail: { name: '러닝 메달케이스',                  img: 'img/hex_hero_d.jpg?v=2',     kinds: [KIND.design, KIND.make] },
    gwanghwa:  { name: '광화수문 라이트박스',              img: 'img/gw_case_real.jpg?v=4',   kinds: [KIND.design, KIND.sample] },
    fitholder: { name: '핏홀더 · 차량용 맞춤 홀더 설계 도구', img: 'img/fit_case_web.jpg?v=1',   kinds: [KIND.mech, KIND.sample] },
    shuttle:   { name: '우주왕복선 무드등',                img: 'img/shuttle_case.jpg?v=1',   kinds: [KIND.design, KIND.sample] },
    obang:     { name: '오방등 무드등',                    img: 'img/obang_case.jpg?v=1',     kinds: [KIND.design, KIND.sample] },
    forklift:  { name: '지게차 교육 시뮬레이터 콕핏',      img: 'img/forklift_case.jpg?v=2',  kinds: [KIND.mech, KIND.make] },
    formula:   { name: '포뮬러 시뮬레이터 콕핏',            img: 'img/formula_case.jpg?v=1',    kinds: [KIND.mech, KIND.make] },
    gt:        { name: 'GT 시뮬레이터 콕핏',                img: 'img/gt_case.jpg?v=1',         kinds: [KIND.mech, KIND.make] },
    gatemedal: { name: '메달 거치 무드등',                 img: 'img/gatemedal_case.jpg?v=2', kinds: [KIND.design, KIND.sample] }
  };
  window.RL_WORKS = WORKS;

  var me = document.currentScript;
  var page = me && me.getAttribute('data-page');
  var key = me && me.getAttribute('data-work');
  var work = key && Object.prototype.hasOwnProperty.call(WORKS, key) ? WORKS[key] : null;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function buildBar() {
    var a = el('a', 'ask-bar');
    var ref = el('span', 'ab-ref');
    var txt = el('span', 'ab-txt');
    var go;
    if (page === 'work' && work) {
      a.href = '../service/?ref=' + key + '#request';
      var img = el('img');
      img.setAttribute('data-src', '../' + work.img);   // 주소는 휴대폰 폭일 때만 넣는다(PC는 사진 칸이 숨겨져 있음)
      img.alt = ''; img.width = 42; img.height = 42; img.decoding = 'async';
      ref.appendChild(img);
      txt.appendChild(el('small', '', '이 작업처럼 만들고 싶다면'));
      txt.appendChild(el('b', '', work.name));
      go = el('span', 'ab-go', '이런 작업 의뢰');
    } else {
      a.href = '#contact';
      txt.appendChild(el('small', '', '스케치 한 장이면 시작할 수 있어요'));
      txt.appendChild(el('b', '', '기구설계 · 제품 디자인 · 샘플 제작'));
      go = el('span', 'ab-go', '의뢰하기');
    }
    go.appendChild(el('i', 'ab-arr', ' →')).setAttribute('aria-hidden', 'true');
    ref.appendChild(txt);
    a.appendChild(ref);
    a.appendChild(go);
    a.addEventListener('click', function () {
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'ask-bar/' + (work ? key : 'home'), title: '의뢰 띠 누름', event: true }); } catch (e) {}
    });
    return a;
  }

  // 작업 상세의 다른 의뢰 링크(머리 · 맨 아래)도 같은 꼬리표를 단다
  function tagLinks() {
    document.querySelectorAll('a[href$="service/#request"]').forEach(function (l) {
      l.setAttribute('href', l.getAttribute('href').replace('service/#request', 'service/?ref=' + key + '#request'));
    });
  }

  // 보이기: 휴대폰은 늘, PC(900px 이상)는 첫 화면을 지나 내려간 뒤. 양식(#contact)이 보이면 숨긴다.
  function watch(bar) {
    var wide = window.matchMedia ? window.matchMedia('(min-width: 900px)') : { matches: false };
    var formSeen = false;
    var thumb = bar.querySelector('img[data-src]');
    function update() {
      if (thumb && !wide.matches && !thumb.getAttribute('src')) thumb.src = thumb.getAttribute('data-src');
      var on = !formSeen && (!wide.matches || window.scrollY > window.innerHeight * 0.6);
      bar.classList.toggle('is-on', on);
      if (on) { bar.removeAttribute('aria-hidden'); bar.removeAttribute('tabindex'); }
      else { bar.setAttribute('aria-hidden', 'true'); bar.setAttribute('tabindex', '-1'); }
    }
    var target = document.getElementById('contact');
    if (target && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        formSeen = es[0].isIntersecting; update();
      }, { rootMargin: '0px 0px -20% 0px' }).observe(target);
    }
    window.addEventListener('scroll', update, { passive: true });
    if (wide.addEventListener) wide.addEventListener('change', update);
    update();
  }

  // 의뢰 양식(service): ?ref=작업 이 있으면 '참고 작업' 카드 + 작업 종류 미리 고르기 + 메일에 들어갈 숨은 칸
  function prefill() {
    var m = /[?&]ref=([a-z]+)(?:&|$)/.exec(location.search);
    var k = m && m[1];
    if (!k || !Object.prototype.hasOwnProperty.call(WORKS, k)) return;
    var w = WORKS[k];
    var form = document.querySelector('#request form[data-ask]');
    var fs = form && form.querySelector('fieldset');
    if (!fs) return;

    var hid = el('input');
    hid.type = 'hidden'; hid.name = 'ref_work'; hid.value = w.name;
    var card = el('div', 'ref-card');
    var img = el('img');
    img.src = '../' + w.img; img.alt = ''; img.width = 54; img.height = 54; img.decoding = 'async';
    var txt = el('span', 'rc-txt');
    txt.appendChild(el('small', '', '참고 작업'));
    txt.appendChild(el('b', '', w.name));
    txt.appendChild(el('em', '', '이 작업과 비슷한 것을 의뢰합니다'));
    var x = el('button', 'ref-x', '✕');
    x.type = 'button'; x.setAttribute('aria-label', '참고 작업 빼기');
    x.addEventListener('click', function () {
      card.remove(); hid.remove();
      var first = form.querySelector('input[name="kind"]');
      if (first) first.focus();
    });
    card.appendChild(img); card.appendChild(txt); card.appendChild(x);
    form.insertBefore(hid, fs);
    form.insertBefore(card, fs);

    form.querySelectorAll('input[name="kind"]').forEach(function (c) {
      if (w.kinds.indexOf(c.value) !== -1) c.defaultChecked = c.checked = true;
    });
  }

  if (page === 'service') prefill();

  if (page === 'home' || (page === 'work' && work)) {
    if (work) tagLinks();
    var bar = buildBar();
    document.body.appendChild(bar);
    document.documentElement.classList.add('has-askbar');
    watch(bar);
  }
})();
