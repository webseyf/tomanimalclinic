/**
 * TOM Animal Clinic - Client Interactions & Conversion Tracking
 * Pure vanilla JavaScript, minimal footprint.
 */
(function () {
  'use strict';

  // Mobile navigation drawer toggle
  var menuBtn = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var iconOpen = document.getElementById('menu-icon-open');
  var iconClose = document.getElementById('menu-icon-close');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('hidden');
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
      }
    });
  }

  // Hero video mute/unmute toggle
  var heroVideo = document.getElementById('hero-video');
  var muteBtn = document.getElementById('hero-video-mute-btn');
  var muteLabel = document.getElementById('hero-video-mute-label');
  var iconMuted = document.getElementById('hero-icon-muted');
  var iconUnmuted = document.getElementById('hero-icon-unmuted');

  if (heroVideo && muteBtn) {
    muteBtn.addEventListener('click', function () {
      heroVideo.muted = !heroVideo.muted;
      var isMuted = heroVideo.muted;
      muteBtn.setAttribute('aria-pressed', String(!isMuted));
      muteBtn.setAttribute('aria-label', isMuted ? 'Unmute video' : 'Mute video');
      if (muteLabel) {
        muteLabel.textContent = isMuted ? 'Unmute' : 'Mute';
      }
      if (iconMuted && iconUnmuted) {
        iconMuted.classList.toggle('hidden', !isMuted);
        iconUnmuted.classList.toggle('hidden', isMuted);
      }
    });
  }

  // Track high-intent conversion clicks for GA4 (when gtag is configured)
  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var locationLabel = link.getAttribute('data-track-location') || 'page';

    if (href.indexOf('tel:') === 0) {
      trackEvent('phone_call_click', {
        event_category: 'conversion',
        event_label: locationLabel,
        phone_number: href.replace('tel:', '')
      });
    } else if (href.indexOf('https://wa.me/') === 0) {
      trackEvent('whatsapp_click', {
        event_category: 'conversion',
        event_label: locationLabel
      });
    } else if (href.indexOf('maps.google.com') !== -1 || href.indexOf('google.com/maps') !== -1) {
      trackEvent('directions_click', {
        event_category: 'conversion',
        event_label: locationLabel
      });
    }
  });
})();
