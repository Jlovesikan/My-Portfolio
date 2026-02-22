var typed = new Typed('.text', {
  strings: ['Web Developer', 'Full Stack Developer',  'MERN &amp; PHP/MySQL'], // array of strings
  typeSpeed: 100,        // typing speed in ms
  backSpeed: 100,         // backspace speed in ms
  loop: true             // repeat infinitely
})


  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navLinks.forEach(nav => nav.classList.remove('active'));
      this.classList.add('active');
    });
  });


// document.querySelectorAll(".skill-wrapper").forEach(wrapper => {

//   let bar = wrapper.querySelector(".custom-bar");
//   let tooltip = wrapper.querySelector(".skill-tooltip");
//   let value = bar.getAttribute("data-value");

//   // small delay so animation trigger
//   setTimeout(() => {
//     bar.style.width = value + "%";
//     tooltip.style.left = value + "%";
//     tooltip.innerText = value + "%";
//   }, 200);

//   // show tooltip AFTER bar animation complete
//   bar.addEventListener("transitionend", () => {
//     tooltip.style.opacity = "1";
//   });

// });

const progressBars = document.querySelectorAll('.progress-bar');

const observer1 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const bar = entry.target;

      // decide width by class
      let targetWidth = 0;
      if(bar.classList.contains('bootstrap')) targetWidth = 90;
      if(bar.classList.contains('javascript')) targetWidth = 70;
      if(bar.classList.contains('mui')) targetWidth = 75;
      if(bar.classList.contains('react')) targetWidth = 80;
      if(bar.classList.contains('tailwind')) targetWidth = 60;

       if(bar.classList.contains('git')) targetWidth = 70;
      if(bar.classList.contains('git-hub')) targetWidth = 70;
      if(bar.classList.contains('vcode')) targetWidth = 85;
      if(bar.classList.contains('figma')) targetWidth = 50;

      // Animate progress bar width
      bar.style.transition = 'width 2s linear';
      bar.style.width = targetWidth + "%";

      // Animate span
      const span = bar.querySelector('.tooltip-span');
      span.style.transition = 'left 2s linear, opacity 2s linear';
      span.style.left =  "%";
      span.style.opacity = 1;
    } else {
      // scroll up போனாலும் reset
      const bar = entry.target;
      bar.style.width = "0%";
      const span = bar.querySelector('.tooltip-span');
      span.style.opacity = 0;
      span.style.left = "%";
    }
  });
}, { threshold: 0.5 });

progressBars.forEach(bar => observer1.observe(bar));


const radialBars = document.querySelectorAll(".radial-progress");

const observer2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    const bar = entry.target;
    const span = bar.querySelector("span");
    const target = parseInt(bar.dataset.value);

    if (entry.isIntersecting) {

      let start = 0;

      // clear previous interval if exists
      if (bar.counter) {
        clearInterval(bar.counter);
      }

      bar.counter = setInterval(() => {

        if (start >= target) {
          clearInterval(bar.counter);
        } else {
          start++;
          bar.style.setProperty("--value", start);
          span.textContent = start + "%";
        }

      }, 20);

    } else {

      // 🔥 Scroll up reset
      bar.style.setProperty("--value", 0);
      span.textContent = "0%";

      if (bar.counter) {
        clearInterval(bar.counter);
      }

    }

  });
}, { threshold: 0.5 });

radialBars.forEach(bar => observer2.observe(bar));