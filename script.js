document.addEventListener('DOMContentLoaded', function(){
  const counters = document.querySelectorAll('.num[data-target]');
  counters.forEach(counter => {
    function run() {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText;
      const increment = Math.ceil(target / 60);
      if (current < target) {
        counter.innerText = Math.min(current + increment, target);
        requestAnimationFrame(run);
      } else {
        counter.innerText = target;
      }
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { run(); io.disconnect(); }
      });
    });
    io.observe(counter);
  });


  const floats = document.querySelectorAll('.float');
  floats.forEach(el => {
    const delay = Math.random() * 2;
    el.style.animationDelay = `${delay}s`;
  });
});