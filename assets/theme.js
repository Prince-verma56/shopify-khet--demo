document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
  // 1. Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // 2. GSAP + ScrollTrigger registration
  gsap.registerPlugin(ScrollTrigger);

  // Sync Lenis with ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0, 0);

  // 3. Header Scroll Effect
  const header = document.getElementById('SiteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 4. Hero Animation (Triggered at 3 seconds)
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroMainTitle = document.querySelector('.hero-main-title');
  const heroDescription = document.querySelector('.hero-description');
  const heroCTA = document.querySelector('.hero-cta-btn');
  const heroRight = document.querySelector('.hero-right-col');
  const heroSlider = document.querySelector('.hero-slider-indicator');
  const siteHeader = document.querySelector('.site-header');
  const heroContentWrapper = document.querySelector('.hero-content-wrapper');
  const heroVideo = document.querySelector('.hero-video-element');

  if (heroVideo && siteHeader && heroContentWrapper) {
    let animationTriggered = false;

    // Split text for parallax reveal effect
    // We add a try-catch in case SplitType isn't fully loaded, though defer should handle it.
    let splitTitle, splitDesc, splitSubtitle;
    if (typeof SplitType !== 'undefined') {
      splitTitle = new SplitType(heroMainTitle, { types: 'lines, words', lineClass: 'split-line' });
      splitDesc = new SplitType(heroDescription, { types: 'lines, words', lineClass: 'split-line' });
      splitSubtitle = new SplitType(heroSubtitle, { types: 'lines, words', lineClass: 'split-line' });
    }

    // Create a GSAP timeline paused by default
    const tl = gsap.timeline({ paused: true });

    // 1. Instantly make containers visible so children can animate
    tl.to([siteHeader, heroContentWrapper], { autoAlpha: 1, duration: 0.1 })
      // 2. Slide down header
      .fromTo(siteHeader, { y: -50 }, { y: 0, duration: 1, ease: 'power3.out' }, '<');

    if (splitSubtitle) {
      tl.from(splitSubtitle.words, { y: '100%', opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.05 }, '-=0.5')
        .from(splitTitle.words, { y: '120%', opacity: 0, rotationZ: 3, duration: 1.2, ease: 'power4.out', stagger: 0.08 }, '-=0.8')
        .from(splitDesc.words, { y: '100%', opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.02 }, '-=0.9');
    } else {
      // Fallback if SplitType failed
      const heroLeft = document.querySelector('.hero-left-col');
      tl.fromTo(heroLeft, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, '-=0.5');
    }

    tl.fromTo(heroCTA, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.8')
      .fromTo(heroRight ? heroRight.children : [], { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.2 }, '-=1')
      .fromTo(heroSlider, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.inOut' }, '-=0.8');

    // Listen to video timeupdate
    heroVideo.addEventListener('timeupdate', () => {
      if (!animationTriggered && heroVideo.currentTime >= 3) {
        animationTriggered = true;
        tl.play();
      }
    });
  }

  // 5. SVG Liquid Hover Logic (Fixed to prevent clashing)
  const hoverTargets = document.querySelectorAll('[data-hover-target]');
  const baseSvg = document.querySelector('.liquid-filter-svg');
  
  if (hoverTargets.length > 0 && baseSvg) {
    hoverTargets.forEach((target, index) => {
      // Clone filter for isolated animation
      const clonedSvg = baseSvg.cloneNode(true);
      const uniqueId = `liquid-filter-${index}`;
      const filterEl = clonedSvg.querySelector('filter');
      const turbFilter = clonedSvg.querySelector('feTurbulence');
      const dispFilter = clonedSvg.querySelector('feDisplacementMap');
      
      filterEl.id = uniqueId;
      document.body.appendChild(clonedSvg);
      
      const image = target.querySelector('.liquid-image');
      if (image) {
        image.style.filter = `url(#${uniqueId})`;
      }

      let hoverTween;
      target.addEventListener('mouseenter', () => {
        if (hoverTween) hoverTween.kill();
        hoverTween = gsap.to({ freq: 0, scale: 0 }, {
          freq: 0.01,
          scale: 15, // Natural subtle effect
          duration: 1.2,
          ease: 'power2.out',
          onUpdate: function () {
            turbFilter.setAttribute('baseFrequency', this.targets()[0].freq);
            dispFilter.setAttribute('scale', this.targets()[0].scale);
          }
        });
      });

      target.addEventListener('mouseleave', () => {
        if (hoverTween) hoverTween.kill();
        hoverTween = gsap.to({ freq: 0.01, scale: 15 }, {
          freq: 0,
          scale: 0,
          duration: 1.5,
          ease: 'power3.out',
          onUpdate: function () {
            turbFilter.setAttribute('baseFrequency', this.targets()[0].freq);
            dispFilter.setAttribute('scale', this.targets()[0].scale);
          }
        });
      });
    });
  }

  // Collection Reveal Logic
  const collectionSection = document.querySelector('#collection');
  const productCards = document.querySelectorAll('#collection .product-card');
  const collectionTitle = document.querySelector('#collection .section-title');

  if (collectionSection) {
    if (typeof SplitType !== 'undefined' && collectionTitle) {
      const splitCollectionTitle = new SplitType(collectionTitle, { types: 'lines, words', lineClass: 'split-line' });
      gsap.from(splitCollectionTitle.words, {
        scrollTrigger: { trigger: collectionSection, start: 'top 80%' },
        y: '100%', opacity: 0, rotationZ: 2, duration: 1, ease: 'power4.out', stagger: 0.05
      });
    }

    if (productCards.length > 0) {
      gsap.fromTo(productCards, 
        { y: 80, opacity: 0 }, 
        { 
          y: 0, opacity: 1, duration: 1.8, ease: 'power2.out', stagger: 0.3, delay: 0.2,
          scrollTrigger: { trigger: collectionSection, start: 'top 60%' } 
        }
      );
    }
  }

  // 6. Brand Story Scroll Sequence (SplitType reveal)
  const storySection = document.querySelector('.khet-brand-story');
  const storyMedia = document.querySelector('.story-media-wrapper');
  const storyBlocks = document.querySelectorAll('.story-text-block');

  if (storySection && storyMedia && storyBlocks.length > 0) {
    storyBlocks.forEach((block, index) => {
      const heading = block.querySelector('.story-heading');
      const paragraph = block.querySelector('.story-paragraph');
      
      // 1. Text Animation Trigger (Plays once, stays visible)
      let splitH, splitP;
      if (typeof SplitType !== 'undefined') {
        if (heading) splitH = new SplitType(heading, { types: 'lines, words', lineClass: 'split-line' });
        if (paragraph) splitP = new SplitType(paragraph, { types: 'lines, words', lineClass: 'split-line' });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: block,
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      });

      if (splitH && splitP) {
        tl.fromTo(splitH.words, { y: '100%', opacity: 0 }, { y: '0%', opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.05 })
          .fromTo(splitP.words, { y: '100%', opacity: 0 }, { y: '0%', opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.02 }, '-=0.6');
      } else {
        tl.to(block, { opacity: 1, duration: 1 });
      }

      // 2. Image Switcher Trigger (Toggles actively based on center of screen)
      ScrollTrigger.create({
        trigger: block,
        start: 'top center',
        end: 'bottom center',
        onToggle: self => {
          if (self.isActive) {
            const mediaImages = document.querySelectorAll('.story-media-image');
            mediaImages.forEach(img => img.classList.remove('active'));
            if (mediaImages[index]) {
              mediaImages[index].classList.add('active');
            }
          }
        }
      });
    });
  }

  // 7. Marquee Horizontal Scroll
  const marqueeSection = document.querySelector('.khet-marquee-ingredients');
  const marqueeTrack = document.querySelector('.marquee-track');

  if (marqueeSection && marqueeTrack) {
    setTimeout(() => {
      let scrollWidth = marqueeTrack.scrollWidth - window.innerWidth;
      if (scrollWidth > 0) {
        gsap.to(marqueeTrack, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeSection,
            start: 'top top',
            end: () => '+=' + scrollWidth,
            pin: true,
            scrub: 1,
          }
        });
      }
    }, 100);
  }

  // 8. Sidebar Menu Toggle & Animation
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebarMenu = document.querySelector('.sidebar-menu');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  let isMenuOpen = false;

  if (menuToggle && sidebarMenu) {
    // Setup SplitType for sidebar links
    let splitLinks = [];
    if (typeof SplitType !== 'undefined') {
      sidebarLinks.forEach(link => {
        splitLinks.push(new SplitType(link, { types: 'lines, words, chars', lineClass: 'split-line' }));
      });
    }

    // Create a GSAP timeline for the menu
    const menuTl = gsap.timeline({ paused: true, defaults: { ease: 'power4.inOut' } });
    
    // Animate Sidebar in from the right
    menuTl.to(sidebarMenu, { x: '0%', duration: 0.8 });

    // Animate Links (Sheet-like parallax reveal)
    if (splitLinks.length > 0) {
      const allChars = splitLinks.map(s => s.chars).flat();
      gsap.set(allChars, { y: '100%', opacity: 0, rotationZ: 5 }); // Initial state
      
      menuTl.to(allChars, {
        y: '0%',
        opacity: 1,
        rotationZ: 0,
        duration: 0.8,
        stagger: 0.02,
        ease: 'power4.out'
      }, '-=0.4'); // Start slightly before sidebar finishes opening
    } else {
      // Fallback if SplitType fails
      gsap.set(sidebarLinks, { y: 20, opacity: 0 });
      menuTl.to(sidebarLinks, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, '-=0.4');
    }

    // Animate Secondary Links and Footer
    const secondaryLinks = document.querySelectorAll('.secondary-link');
    const sidebarFooter = document.querySelector('.sidebar-footer');
    
    if (secondaryLinks.length > 0) {
      menuTl.to(secondaryLinks, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' }, '-=0.4');
    }
    if (sidebarFooter) {
      menuTl.to(sidebarFooter, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.2');
    }

    const menuOverlay = document.querySelector('.menu-overlay');

    const closeMenu = () => {
      menuToggle.classList.remove('menu-open');
      if (menuOverlay) menuOverlay.classList.remove('active');
      menuTl.timeScale(1.5).reverse();
      document.body.style.overflow = '';
      isMenuOpen = false;
    };

    menuToggle.addEventListener('click', () => {
      if (!isMenuOpen) {
        isMenuOpen = true;
        menuToggle.classList.add('menu-open');
        if (menuOverlay) menuOverlay.classList.add('active');
        menuTl.timeScale(1).play();
        document.body.style.overflow = 'hidden'; // Prevent scrolling
      } else {
        closeMenu();
      }
    });
    
    // Close sidebar when clicking a link or the overlay
    sidebarLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    if (menuOverlay) {
      menuOverlay.addEventListener('click', closeMenu);
    }
  }

  // 9. Curated Combos Animations
  const comboCards = document.querySelectorAll('.combo-card');
  if (comboCards.length > 0 && typeof gsap !== 'undefined') {
    gsap.fromTo(comboCards, 
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.khet-curated-combos',
          start: 'top 75%'
        }
      }
    );
  }
});
