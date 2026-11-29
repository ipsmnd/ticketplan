/* TicketPlan — main script (jQuery + Bootstrap 5) */
$(function () {
  'use strict';

  /* ------------------------------------------------------------
   * 1. DATA  (edit these arrays to change the site content)
   * img = Unsplash photo id. If a photo can't load, an illustrated
   * landmark scene is shown instead, so the layout never breaks.
   * ---------------------------------------------------------- */
  var deals = [
    { name: 'Italy Colosseum',   scene: 'colosseum', sky: 'day',   img: '1552832230-c0197dd311b5', days: '5 Days / 4 Nights', stay: 'Luxury Stay | Breakfast',   price: 499, old: 699 },
    { name: 'Egypt Pyramids',    scene: 'pyramids',  sky: 'gold',  img: '1503177119275-0aa32b3a9368', days: '4 Days / 3 Nights', stay: '5 Star Hotel | Breakfast', price: 399, old: 529 },
    { name: 'Taj Mahal',         scene: 'taj',       sky: 'dusk',  img: '1564507592333-c60657eea523', days: '3 Days / 2 Nights', stay: 'Luxury Stay | Breakfast',   price: 299, old: 379 },
    { name: 'Istanbul Mosque',   scene: 'mosque',    sky: 'dusk',  img: '1524231757912-21f4fe3a7200', days: '5 Days / 4 Nights', stay: '4 Star Hotel | Breakfast', price: 499, old: 769 },
    { name: 'Paris Eiffel Tower',scene: 'eiffel',    sky: 'day',   img: '1502602898657-3e91760cbb34', days: '6 Days / 5 Nights', stay: 'Boutique Hotel | Breakfast',price: 649, old: 899 },
    { name: 'London Big Ben',    scene: 'bigben',    sky: 'night', img: '1513635269975-59663e0ac1ad', days: '4 Days / 3 Nights', stay: 'City Hotel | Breakfast',   price: 549, old: 729 },
    { name: 'Bangkok Wat Arun',  scene: 'prang',     sky: 'gold',  img: '1563492065599-3520f775eeed', days: '5 Days / 4 Nights', stay: 'Resort | All Meals',       price: 359, old: 520 }
  ];

  var destinations = [
    { country: 'Pakistan', place: 'Hiran Minar', scene: 'minar',     sky: 'dusk',  img: '1586724237569-f3d0c1dee8c6', featured: true,
      text: 'From stunning landscapes to rich cultures, explore the most captivating places around the globe. Your next adventure awaits!' },
    { country: 'India',    place: 'Taj Mahal',    scene: 'taj',       sky: 'dusk',  img: '1548013146-72479768bada' },
    { country: 'France',   place: 'Eiffel Tower', scene: 'eiffel',    sky: 'day',   img: '1511739001486-6bfe10ce785f' },
    { country: 'Turkiye',  place: 'Hagia Sophia', scene: 'mosque',    sky: 'night', img: '1541432901042-2d8bd64b4a9b' },
    { country: 'Italy',    place: 'Colosseum',    scene: 'colosseum', sky: 'day',   img: '1552832230-c0197dd311b5' },
    { country: 'Canada',   place: 'CN Tower',     scene: 'cntower',   sky: 'dusk',  img: '1517090504586-fde19ea6066f' },
    { country: 'Thailand', place: 'Wat Arun Temple', scene: 'prang',  sky: 'gold',  img: '1563492065599-3520f775eeed' },
    { country: 'Egypt',    place: 'Giza Pyramids',scene: 'pyramids',  sky: 'gold',  img: '1503177119275-0aa32b3a9368', extra: true },
    { country: 'United Kingdom', place: 'Big Ben', scene: 'bigben',   sky: 'night', img: '1513635269975-59663e0ac1ad', extra: true },
    { country: 'Turkiye',  place: 'Blue Mosque',  scene: 'mosque',   sky: 'dusk',  img: '1524231757912-21f4fe3a7200', extra: true }
  ];

  var heroCards = [
    { name: 'London',  scene: 'bigben', sky: 'dusk',  img: '1513635269975-59663e0ac1ad', pos: 'left' },
    { name: 'Agra',    scene: 'taj',    sky: 'day',   img: '1564507592333-c60657eea523', pos: 'center' },
    { name: 'Istanbul',scene: 'mosque', sky: 'night', img: '1524231757912-21f4fe3a7200', pos: 'right' }
  ];

  var reviews = [
    { name: 'Aisha R.',  trip: 'Istanbul, 5 days', text: 'Every transfer and hotel was sorted before we landed. The sunset cruise on the Bosphorus was the highlight of our year.' },
    { name: 'Daniel M.', trip: 'Rome, 4 days',     text: 'Skip-the-line Colosseum tickets and a hotel steps from the Pantheon. Booking took me ten minutes.' },
    { name: 'Priya S.',  trip: 'Agra, 3 days',     text: 'Our guide timed the Taj Mahal visit for sunrise. Support answered at 2 a.m. when our train was delayed.' }
  ];

  /* ------------------------------------------------------------
   * 2. HELPERS
   * ---------------------------------------------------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function offPct(d) { return Math.round((d.old - d.price) / d.old * 100); }
  function imgUrl(id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 700) + '&q=75'; }

  /* Illustrated landmark silhouettes (fallback when photos can't load) */
  var P = {
    taj: 'M95 262V232h210v30zM120 232v-50h160v50zM150 182q0-58 50-80q50 22 50 80zM199 102v-24h2v24zM128 182q0-22 14-30q14 8 14 30zM244 182q0-22 14-30q14 8 14 30zM76 262V142l5-12 5 12v120zM314 262V142l5-12 5 12v120zM58 262V176l3-8 3 8v86zM336 262V176l3-8 3 8v86z',
    mosque: 'M90 262v-40h220v40zM120 222q0-60 80-72q80 12 80 72zM198 150v-22h4v22zM100 222q0-28 30-36q30 8 30 36zM240 222q0-28 30-36q30 8 30 36zM62 262V110l4-26 4 26v152zM330 262V110l4-26 4 26v152zM88 262V140l3-20 3 20v122zM306 262V140l3-20 3 20v122z',
    pyramids: 'M40 262L150 118l112 144zM205 262l88-98 88 98zM-20 262l45-50 45 50z',
    eiffel: 'M140 262Q180 200 192 132L197 40h6l5 92Q220 200 260 262h-26Q215 222 200 222Q185 222 166 262zM166 190h68v7h-68zM184 128h32v6h-32zM199 40V18h2v22z',
    bigben: 'M184 262V96h32v166zM180 96h40v-8h-40zM186 88l14-52 14 52zM210 114a10 10 0 1 0-20 0a10 10 0 1 0 20 0zM40 262v-48h144v48zM216 262v-40h150v40zM60 214v-14h6v14zM110 214v-18h6v18zM150 214v-14h6v14zM250 222v-14h6v14zM310 222v-16h6v16z',
    cntower: 'M188 262L196 132L197 60h6l1 72L212 262zM184 128a16 9 0 1 0 32 0a16 9 0 1 0-32 0zM199 60V10h2v50zM40 262v-60h34v60zM80 262v-90h30v90zM116 262v-50h28v50zM232 262v-70h30v70zM268 262v-104h36v104zM310 262v-56h40v56z',
    prang: 'M150 262L170 200L182 140L192 80L200 28L208 80L218 140L230 200L250 262zM88 262L100 212L110 168L120 212L132 262zM268 262L280 212L290 168L300 212L312 262zM40 262v-16h330v16z',
    minar: 'M186 262L190 92h20l4 170zM182 92h36v-7h-36zM188 85q12-24 24 0zM199 61v-8h2v8zM70 262v-26h80v26zM78 236q32-26 64 0zM250 262v-26h80v26zM258 236q32-26 64 0z'
  };
  (function () { // colosseum with arch windows
    var w = '';
    [[172, 18], [202, 20], [234, 22]].forEach(function (r) {
      for (var x = 66; x < 336; x += 24) { w += 'M' + x + ' ' + r[0] + 'h12v' + r[1] + 'h-12z'; }
    });
    P.colosseum = 'M48 262V164Q200 122 352 160V262z' + w;
  })();

  function sceneSvg(name) {
    var body;
    if (name === 'skyline') {
      body = '<g opacity=".5">' + bars(-900, 1300, 11) + '</g>' +
        '<g transform="translate(-330 30) scale(.85)"><path d="' + P.mosque + '"/></g>' +
        '<g transform="translate(40 -10) scale(1.05)"><path d="' + P.eiffel + '"/></g>' +
        '<g transform="translate(330 20) scale(.9)"><path d="' + P.bigben + '"/></g>';
    } else if (name === 'balloons') {
      body = '<path d="M-1000 262Q-600 170-250 230T300 200T900 230T1400 210V400H-1000z"/>' +
        balloon(60, 70, 26, '#e8304a') + balloon(330, 50, 20, '#f7a531') + balloon(220, 130, 14, '#7a2cae') +
        balloon(-260, 90, 22, '#f7a531') + balloon(620, 80, 24, '#e8304a') + balloon(-520, 40, 16, '#7a2cae');
    } else {
      body = '<path fill-rule="evenodd" d="' + (P[name] || P.taj) + '"/>';
    }
    return '<svg class="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax ' + (name === 'skyline' || name === 'balloons' ? 'meet' : 'slice') + '" aria-hidden="true" fill="currentColor" style="overflow:visible">' +
      '<rect x="-3000" y="258" width="6400" height="600"/>' + body + '</svg>';
  }
  function bars(from, to, seed) {
    var s = '', x = from;
    while (x < to) {
      seed = (seed * 9301 + 49297) % 233280;
      var w = 24 + seed % 30, h = 40 + seed % 90;
      s += '<rect x="' + x + '" y="' + (262 - h) + '" width="' + w + '" height="' + h + '"/>';
      x += w + 4;
    }
    return s;
  }
  function balloon(x, y, r, c) {
    return '<g><ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 1.15) + '" fill="' + c + '"/>' +
      '<path d="M' + (x - r * .55) + ' ' + (y + r * .9) + 'L' + (x - r * .2) + ' ' + (y + r * 1.6) + 'M' + (x + r * .55) + ' ' + (y + r * .9) + 'L' + (x + r * .2) + ' ' + (y + r * 1.6) + '" stroke="#4a2341" stroke-width="1.2"/>' +
      '<rect x="' + (x - r * .22) + '" y="' + (y + r * 1.6) + '" width="' + (r * .44) + '" height="' + (r * .35) + '" fill="#4a2341"/></g>';
  }

  /* Fill a .media element with the scene + photo layer */
  function buildMedia($el, o) {
    $el.addClass('media sky-' + (o.sky || 'dusk')).html(sceneSvg(o.scene));
    if (!o.img) return;
    var img = new Image();
    img.alt = '';
    img.loading = 'lazy';
    img.onload = function () { if (img.naturalWidth > 0) { $(img).addClass('loaded'); } else { $(img).remove(); } };
    img.onerror = function () { $(img).remove(); };
    img.src = imgUrl(o.img, o.w);
    $el.append(img);
  }
  function mediaDiv(o) { return '<div class="media" data-scene="' + o.scene + '" data-sky="' + o.sky + '" data-img="' + (o.img || '') + '"></div>'; }
  function hydrateMedia($scope) {
    $scope.find('.media[data-scene]').each(function () {
      var $m = $(this);
      buildMedia($m, { scene: $m.data('scene'), sky: $m.data('sky'), img: $m.data('img'), w: $m.data('w') });
      $m.removeAttr('data-scene');
    });
  }

  var toast = bootstrap.Toast.getOrCreateInstance(document.getElementById('tpToast'));
  function notify(msg) { $('#tpToastBody').text(msg); toast.show(); }

  /* ------------------------------------------------------------
   * 3. RENDER
   * ---------------------------------------------------------- */
  // Hero cards
  $('#heroCards').html(heroCards.map(function (c, i) {
    return '<div class="hero-card" data-pos="' + c.pos + '" data-i="' + i + '" role="button" tabindex="0" aria-label="' + esc(c.name) + '">' +
      mediaDiv(c) + '<div class="cap"><i class="bi bi-geo-alt-fill"></i> ' + esc(c.name) + '</div></div>';
  }).join(''));

  // Deals
  function renderDeals(list) {
    if (!list.length) {
      $('#dealTrack').html('<div class="empty-deals"><i class="bi bi-compass fs-2 d-block mb-2"></i>No deals match that destination yet. Try Italy, Egypt, Paris or Bangkok.</div>');
      return;
    }
    $('#dealTrack').html(list.map(function (d) {
      var i = deals.indexOf(d);
      return '<article class="deal-card" data-i="' + i + '">' + mediaDiv(d) +
        '<div class="deal-shade"></div>' +
        '<span class="badge-off">-' + offPct(d) + '%</span>' +
        '<button class="heart' + (wish[i] ? ' on' : '') + '" aria-label="Save ' + esc(d.name) + '" aria-pressed="' + !!wish[i] + '"><i class="bi bi-heart"></i></button>' +
        '<div class="deal-body"><h3>' + esc(d.name) + '</h3>' +
        '<div class="meta">' + esc(d.days) + '<br>' + esc(d.stay) + '</div>' +
        '<div class="price-row">From <strong>' + money(d.price) + '</strong> <s>' + money(d.old) + '</s></div>' +
        '<button class="btn-white book-btn">Discover Now</button></div></article>';
    }).join(''));
    hydrateMedia($('#dealTrack'));
    $('#dealTrack').scrollLeft(0);
  }

  // Destinations
  $('#destGrid').html(destinations.map(function (d, i) {
    var cls = 'dest' + (d.featured ? ' featured' : '') + (d.extra ? ' extra' : '');
    var inner = d.featured
      ? '<b>' + esc(d.country) + '</b><span>' + esc(d.place) + '</span><p>' + esc(d.text) + '</p><span class="explore">Explore Now</span>'
      : '<b>' + esc(d.country) + '</b><span>' + esc(d.place) + '</span>';
    return '<button class="' + cls + '" data-i="' + i + '">' + mediaDiv(d) + '<div class="dest-shade"></div><div class="dest-txt">' + inner + '</div></button>';
  }).join(''));

  // Reviews
  $('#reviewRow').html(reviews.map(function (r) {
    var initials = r.name.split(' ').map(function (p) { return p.charAt(0); }).join('');
    return '<div class="col-md-4 reveal"><div class="review"><div class="stars">★★★★★</div><p>' + esc(r.text) + '</p>' +
      '<div class="who"><span class="avatar">' + esc(initials) + '</span><div><strong>' + esc(r.name) + '</strong><small>' + esc(r.trip) + '</small></div></div></div></div>';
  }).join(''));

  // Footer list + search suggestions
  var countries = [];
  destinations.forEach(function (d) { if (countries.indexOf(d.country) < 0) countries.push(d.country); });
  $('#footerDest').html(countries.slice(0, 6).map(function (c) { return '<li><a href="#destinations">' + esc(c) + '</a></li>'; }).join(''));
  var places = countries.concat(deals.map(function (d) { return d.name; }));
  $('#placeList').html(places.map(function (p) { return '<option value="' + esc(p) + '">'; }).join(''));
  $('#year').text(new Date().getFullYear());

  // Wishlist state (kept in this browser only)
  var wish = {};
  try { wish = JSON.parse(localStorage.getItem('tp-wish') || '{}') || {}; } catch (e) { wish = {}; }
  function saveWish() {
    try { localStorage.setItem('tp-wish', JSON.stringify(wish)); } catch (e) { /* storage unavailable */ }
    var n = Object.keys(wish).length;
    $('#wishCount').text(n).toggleClass('show', n > 0);
  }

  renderDeals(deals);
  hydrateMedia($(document));
  saveWish();

  /* ------------------------------------------------------------
   * 4. INTERACTIONS
   * ---------------------------------------------------------- */
  // Navbar shadow, back-to-top, active link
  var $nav = $('#mainNav'), $top = $('#toTop'), sections = ['home', 'deals', 'destinations', 'why', 'reviews', 'contact'];
  function onScroll() {
    var y = $(window).scrollTop();
    $nav.toggleClass('scrolled', y > 30);
    $top.toggleClass('show', y > 600);
    $('.reveal:not(.in)').each(function () {
      if (this.getBoundingClientRect().top < window.innerHeight - 60) $(this).addClass('in');
    });
  }
  $(window).on('scroll', onScroll); onScroll();
  $top.on('click', function () { $('html,body').animate({ scrollTop: 0 }, 500); });
  $('#navMenu a[href^="#"]:not([data-bs-toggle])').on('click', function () {
    var c = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
    if (c) c.hide();
  });
  $('#wishBtn').on('click', function () {
    var n = Object.keys(wish).length;
    notify(n ? 'You have ' + n + ' saved deal' + (n > 1 ? 's' : '') + '.' : 'Tap the heart on any deal to save it.');
  });

  // Hero cards: click a side card to bring it to the centre
  function rotateHero(i) {
    var $cards = $('.hero-card'), cur = $cards.eq(i).attr('data-pos');
    if (cur === 'center') return;
    var order = cur === 'right' ? { left: 'right', center: 'left', right: 'center' } : { left: 'center', center: 'right', right: 'left' };
    $cards.each(function () { $(this).attr('data-pos', order[$(this).attr('data-pos')]); });
  }
  $('#heroCards').on('click keydown', '.hero-card', function (e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    rotateHero($(this).index());
  });
  var heroTimer = setInterval(function () {
    if (document.hidden) return;
    rotateHero($('.hero-card[data-pos="right"]').index());
  }, 4500);
  $('#heroCards').on('mouseenter', function () { clearInterval(heroTimer); });

  // Deals carousel
  function step() { var $c = $('.deal-card').first(); return $c.length ? $c.outerWidth() + 20 : 300; }
  $('#dealNext').on('click', function () { var t = $('#dealTrack')[0]; t.scrollBy({ left: step(), behavior: 'smooth' }); });
  $('#dealPrev').on('click', function () { var t = $('#dealTrack')[0]; t.scrollBy({ left: -step(), behavior: 'smooth' }); });
  $('#dealTrack').on('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); $('#dealNext').trigger('click'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); $('#dealPrev').trigger('click'); }
  });

  // Wishlist hearts
  $('#dealTrack').on('click', '.heart', function () {
    var i = $(this).closest('.deal-card').data('i'), on = !wish[i];
    if (on) wish[i] = 1; else delete wish[i];
    $(this).toggleClass('on', on).attr('aria-pressed', on);
    saveWish();
    notify(on ? deals[i].name + ' saved to your wishlist' : deals[i].name + ' removed from your wishlist');
  });

  // Destinations: view all + open booking
  $('#viewAllBtn').on('click', function () {
    var all = $('#destGrid').toggleClass('all').hasClass('all');
    $(this).html(all ? 'Show Fewer <i class="bi bi-arrow-up-circle-fill"></i>' : 'View All Destinations <i class="bi bi-arrow-right-circle-fill"></i>');
  });

  /* ---------- Booking modal ---------- */
  var bookModal = new bootstrap.Modal('#bookModal'), current = null;
  function openBooking(o) {
    current = o;
    buildMedia($('#bookMedia').empty(), o);
    $('#bookPlace').text(o.name);
    $('#bookMeta').text(o.meta);
    $('#bookOff').text(o.off ? '-' + o.off + '%' : '').toggle(!!o.off);
    $('#bookPrice').text('From ' + money(o.price) + ' / person');
    $('#bookForm').show()[0].reset();
    $('#bookForm .is-invalid').removeClass('is-invalid');
    $('#bPeople').val(String(Math.max(1, Math.min(6, travelers.adults + travelers.children))));
    $('#bDate').attr('min', today).val($('#checkIn').val() || '');
    $('#bookDone').hide();
    updateTotal();
    bookModal.show();
  }
  function updateTotal() { if (current) $('#bookTotal').text(money(current.price * Number($('#bPeople').val()))); }
  $('#bPeople').on('change', updateTotal);

  $('#dealTrack').on('click', '.book-btn', function () {
    var d = deals[$(this).closest('.deal-card').data('i')];
    openBooking({ name: d.name, scene: d.scene, sky: d.sky, img: d.img, meta: d.days + ' · ' + d.stay, price: d.price, off: offPct(d) });
  });
  $('#destGrid').on('click', '.dest', function () {
    var d = destinations[$(this).data('i')];
    var match = deals.filter(function (x) { return x.scene === d.scene; })[0];
    openBooking({ name: d.place + ', ' + d.country, scene: d.scene, sky: d.sky, img: d.img,
      meta: match ? match.days + ' · ' + match.stay : '5 Days / 4 Nights · Hotel | Breakfast',
      price: match ? match.price : 449, off: match ? offPct(match) : 0 });
  });

  function validate($form) {
    var ok = true;
    $form.find('input[required]').each(function () {
      var bad = !this.checkValidity();
      $(this).toggleClass('is-invalid', bad);
      if (bad) ok = false;
    });
    return ok;
  }
  $('#bookForm').on('submit', function (e) {
    e.preventDefault();
    if (!validate($(this))) return;
    var n = $('#bPeople').val();
    $('#bookDoneText').text('Thanks, ' + $('#bName').val().split(' ')[0] + '! We will email ' + $('#bEmail').val() +
      ' about ' + current.name + ' for ' + n + ' traveler' + (n > 1 ? 's' : '') + ' (est. ' + $('#bookTotal').text() + ').');
    $(this).hide();
    $('#bookDone').fadeIn(200);
  });
  $('#signForm').on('submit', function (e) {
    e.preventDefault();
    if (!validate($(this))) return;
    bootstrap.Modal.getInstance('#signInModal').hide();
    notify('Signed in as ' + $('#sEmail').val() + ' (demo)');
    this.reset();
  });

  /* ---------- Search bar ---------- */
  var today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $('#checkIn, #checkOut').attr('min', today);
  $('#checkIn').on('change', function () {
    var v = this.value;
    $('#checkOut').attr('min', v || today);
    if ($('#checkOut').val() && $('#checkOut').val() <= v) $('#checkOut').val('');
  });

  var travelers = { adults: 2, children: 1, rooms: 1 }, limits = { adults: [1, 10], children: [0, 8], rooms: [1, 5] };
  function paintTravelers() {
    $('.t-row').each(function () {
      var k = $(this).data('key'), v = travelers[k];
      $(this).find('span').text(v);
      $(this).find('.minus').prop('disabled', v <= limits[k][0]);
      $(this).find('.plus').prop('disabled', v >= limits[k][1]);
    });
    var t = travelers.adults + ' Adult' + (travelers.adults > 1 ? 's' : '');
    if (travelers.children) t += ', ' + travelers.children + ' Child' + (travelers.children > 1 ? 'ren' : '');
    if (travelers.rooms > 1) t += ', ' + travelers.rooms + ' Rooms';
    $('#travelersText').text(t);
  }
  $('.t-row').on('click', 'button', function () {
    var k = $(this).closest('.t-row').data('key');
    travelers[k] += $(this).hasClass('plus') ? 1 : -1;
    paintTravelers();
  });
  function togglePop(show) {
    $('#travelersPop').stop(true, true)[show ? 'fadeIn' : 'fadeOut'](150);
    $('#travelersBtn').attr('aria-expanded', show);
  }
  $('#travelersBtn').on('click', function (e) { e.stopPropagation(); togglePop(!$('#travelersPop').is(':visible')); });
  $('#travelersDone').on('click', function () { togglePop(false); });
  $('#travelersPop').on('click', function (e) { e.stopPropagation(); });
  $(document).on('click', function () { if ($('#travelersPop').is(':visible')) togglePop(false); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape') togglePop(false); });
  paintTravelers();

  $('#searchForm').on('submit', function (e) {
    e.preventDefault();
    var q = $.trim($('#where').val()).toLowerCase(), cin = $('#checkIn').val(), cout = $('#checkOut').val(), $err = $('#searchError');
    if (cin && cout && cout <= cin) { $err.text('Check-out must be after check-in.').show(); return; }
    $err.hide();
    var list = deals;
    if (q) {
      var countryScenes = destinations.filter(function (d) { return d.country.toLowerCase().indexOf(q) > -1 || d.place.toLowerCase().indexOf(q) > -1; })
        .map(function (d) { return d.scene; });
      list = deals.filter(function (d) { return d.name.toLowerCase().indexOf(q) > -1 || countryScenes.indexOf(d.scene) > -1; });
      $('#filterNote').css('display', 'flex').html('Showing deals for “' + esc($('#where').val()) + '” <button type="button" id="clearFilter">Clear</button>');
    } else {
      $('#filterNote').hide();
    }
    renderDeals(list);
    $('html,body').animate({ scrollTop: $('#deals').offset().top - 80 }, 500);
  });
  $('#filterNote').on('click', '#clearFilter', function () {
    $('#where').val(''); $('#filterNote').hide(); renderDeals(deals);
  });

  /* ---------- Newsletter ---------- */
  $('#newsForm').on('submit', function (e) {
    e.preventDefault();
    var $in = $('#newsEmail'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($in.val());
    $('#newsMsg').text(ok ? '✓ Thanks! Check your inbox to confirm.' : 'Please enter a valid email address.')
      .css('color', ok ? '#fff' : '#ffd3da');
    if (ok) $in.val('');
  });

  // Reveal-on-scroll for section heads
  $('.section-head, .why-card, .news-band').addClass('reveal');
  onScroll();
});
