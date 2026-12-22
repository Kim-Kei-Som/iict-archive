(() => {
  const bar = document.querySelector('.topbar')
  const links = [...bar.querySelectorAll('a[href*="#"]')]
  const section = document.body.dataset.group
  const targets = links.map(link => document.getElementById(link.hash.slice(1)))
  function updateNav() {
    bar.classList.toggle('solid', window.scrollY > 10)
    let active = section
    if (!section) {
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= bar.offsetHeight + 35) active = target.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        const chosen = targets.find(target => location.hash === '#' + target.id)
        active = chosen && chosen.getBoundingClientRect().top >= bar.offsetHeight - 1
          ? chosen.id
          : targets[targets.length - 1].id
      }
    }
    for (const link of links) {
      if (link.hash === '#' + active) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
  }
  for (const type of ['scroll','resize','hashchange','pageshow']) {
    window.addEventListener(type, updateNav, {passive:true})
  }
  updateNav()
})()
