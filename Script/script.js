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
