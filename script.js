document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Deposit & Discount Calculator
  const calcTrip = document.getElementById('calcTrip');
  const calcGuests = document.getElementById('calcGuests');
  const calcEarly = document.getElementById('calcEarly');
  const calcFriends = document.getElementById('calcFriends');

  const resBase = document.getElementById('resBase');
  const resDiscount = document.getElementById('resDiscount');
  const resTotal = document.getElementById('resTotal');
  const resDeposit = document.getElementById('resDeposit');

  const formatEuro = (val) => `€${Math.round(val).toLocaleString('en-US')}`;

  function updateCalculator() {
    const unitPrice = Number(calcTrip.value);
    const guests = Math.max(1, Math.min(12, Number(calcGuests.value) || 1));
    const baseTotal = unitPrice * guests;

    let discountRate = 0;
    if (calcEarly.checked) discountRate += 0.10;
    if (calcFriends.checked && guests >= 3) discountRate += 0.05;

    const savings = baseTotal * discountRate;
    const finalTotal = baseTotal - savings;
    const deposit = finalTotal * 0.30;

    resBase.textContent = formatEuro(baseTotal);
    resDiscount.textContent = savings > 0 ? `-${formatEuro(savings)}` : '€0';
    resTotal.textContent = formatEuro(finalTotal);
    resDeposit.textContent = formatEuro(deposit);
  }

  [calcTrip, calcGuests, calcEarly, calcFriends].forEach((el) => {
    el.addEventListener('input', updateCalculator);
    el.addEventListener('change', updateCalculator);
  });

  // Quick-select trip buttons
  document.querySelectorAll('.select-trip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      calcTrip.value = btn.dataset.trip === 'sicily' ? '2490' : '1290';
      updateCalculator();
      document.getElementById('booking-calculator').scrollIntoView({ behavior: 'smooth' });
    });
  });

  updateCalculator();

  // Interactive Film Passport Stamps
  const stampsGrid = document.getElementById('stampsGrid');
  const stampCounter = document.getElementById('stampCounter');

  if (stampsGrid) {
    stampsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.stamp-btn');
      if (!btn) return;
      btn.classList.toggle('stamped');
      const status = btn.querySelector('.stamp-status');
      status.textContent = btn.classList.contains('stamped') ? 'STAMPED' : 'CLICK TO STAMP';

      const totalStamped = stampsGrid.querySelectorAll('.stamp-btn.stamped').length;
      stampCounter.textContent = `${totalStamped} / 4 Stamped`;
    });
  }

  // Journal Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const journalCards = document.querySelectorAll('.journal-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      journalCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });

  // Modal System (Journal Stories & Booking Request)
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const stories = {
    roman: {
      title: 'Why Roman Holiday Was Shot in Black and White',
      body: '<p>Director William Wyler originally hoped to film in Technicolor. However, shooting on location throughout Rome with a tighter budget meant black-and-white stock was chosen—giving the 1953 streets, Via Margutta 51, and the Vespa scenes their iconic, timeless contrast.</p><p>On our <strong>Roman Holiday Retraced</strong> itinerary, our film guide walks you through the exact framing choices and studio history.</p>'
    },
    vitelli: {
      title: 'Bar Vitelli in Savoca: 55 Years Later',
      body: '<p>Perched above the Ionian coast, Savoca has barely changed since filming in 1971. Guests on <strong>Sicily on Screen</strong> pause beneath the pergola for fresh Sicilian lemon granita and receive their first Film Passport stamp from our local partner.</p>'
    },
    modica: {
      title: 'Grainy, Dark, IGP: The Chocolate Makers of Modica',
      body: '<p>Modica chocolate is never conched at high heat, keeping its sugar crystals crisp and aromatic. Our visit supports local artisans directly—part of our pledge that at least 80% of trip spending stays with local Italian suppliers.</p>'
    },
    montalbano: {
      title: 'Vigàta Exists: Walking the Montalbano Locations',
      body: '<p>Across Baroque towns in south-eastern Sicily—Scicli, Ragusa Ibla, and the seafront of Punta Secca—fictional Vigàta comes alive. We time our visits outside peak hours for small-group storytelling.</p>'
    }
  };

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.querySelectorAll('.read-story-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const story = stories[btn.dataset.story];
      if (story) openModal(story.title, story.body);
    });
  });

  const openBookingModalBtn = document.getElementById('openBookingModalBtn');
  if (openBookingModalBtn) {
    openBookingModalBtn.addEventListener('click', () => {
      const selectedName = calcTrip.options[calcTrip.selectedIndex].text;
      const depositAmt = resDeposit.textContent;
      const totalAmt = resTotal.textContent;

      openModal(
        'Direct Booking Request',
        `<p>Selected: <strong>${selectedName}</strong><br/>Estimated Total: <strong>${totalAmt}</strong> · 30% Deposit: <strong>${depositAmt}</strong></p>
         <form class="modal-form" id="bookingRequestForm">
           <input type="text" placeholder="Your Full Name" required />
           <input type="email" placeholder="Your Email Address" required />
           <select required>
             <option value="">Preferred 2027 Departure</option>
             <option>14 April 2027 (Sicily launch)</option>
             <option>24 April 2027 (Sicily launch)</option>
             <option>May / June 2027</option>
             <option>September / October 2027</option>
           </select>
           <button type="submit" class="btn btn-primary">Send Request</button>
         </form>`
      );

      const bookingForm = document.getElementById('bookingRequestForm');
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        modalBody.innerHTML = '<p>Thank you! Your direct booking request has been noted. A confirmation and 30% deposit link would be sent to your email by the Time Traveller team.</p>';
      });
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      if (!email) return;
      newsletterMsg.textContent = `Welcome aboard! ${email} is subscribed to "Now Showing" (look out for our 10% early-booking offer).`;
      newsletterForm.reset();
    });
  }
});
