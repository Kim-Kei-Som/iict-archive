(() => {
  const show = document.querySelector('.show')
  const rail = show.querySelector('.rail')
  const slides = [...rail.children]
  const dots = [...show.querySelectorAll('.steps button')]
  const auto = document.getElementById('auto')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const count = slides.length
  let current = 0
  let playing = !motion.matches
  let visible = true
  let hover = false
  let timer, finish, touch

  // 맨 끝에서도 한 칸만 움직이도록 양쪽에 한 장씩 붙인다.
  function edge(slide) {
    const copy = slide.cloneNode(true)
    copy.inert = true
    copy.setAttribute('aria-hidden','true')
    copy.querySelectorAll('a').forEach(a => a.removeAttribute('href'))
    return copy
  }
  rail.prepend(edge(slides[count - 1]))
  rail.append(edge(slides[0]))
  function position(n, animate) {
    rail.style.transition = animate ? '' : 'none'
    rail.style.transform = 'translateX(' + (-100 * (n + 1)) + '%)'
  }
  function settle() {
    clearTimeout(finish)
    finish = null
    position(current,false)
  }
  function schedule() {
    clearTimeout(timer)
    if (playing && visible && !document.hidden && !hover && !touch && !rail.contains(document.activeElement)) {
      timer = setTimeout(() => select(current + 1, false), 6500)
    }
  }
  function select(index, announce = true) {
    if (finish) settle()
    const next = (index + count) % count
    if (current !== next) {
      // 양 끝에서 위치를 맞춘 뒤에 다음 전환을 시작한다.
      void rail.offsetWidth
      current = next
      position(index,!motion.matches)
      if (index !== current) {
        if (motion.matches) settle()
        else finish = setTimeout(settle,750)
      }
      slides.forEach((slide,i) => {
        slide.inert = i !== current
        slide.setAttribute('aria-hidden', String(i !== current))
        dots[i].setAttribute('aria-pressed',String(i === current))
      })
      if (announce) document.getElementById('live').textContent = slides[current].getAttribute('aria-label')
    }
    schedule()
  }
  rail.addEventListener('transitionend', e => {
    if (finish && e.target === rail && e.propertyName === 'transform') settle()
  })
  function setPlaying(on) {
    playing = on
    auto.children[0].hidden = !on
    auto.children[1].hidden = on
    auto.setAttribute('aria-label', on ? '자동 넘김 일시 정지' : '자동 넘김 재생')
    schedule()
  }
  dots.forEach((dot,i) => dot.onclick = () => select(i))
  document.getElementById('prev').onclick = () => select(current - 1)
  document.getElementById('next').onclick = () => select(current + 1)
  auto.onclick = () => setPlaying(!playing)
  show.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    select(current + (e.key === 'ArrowRight' ? 1 : -1))
    dots[current].focus({preventScroll:true})
  })
  rail.addEventListener('focusin', () => clearTimeout(timer))
  rail.addEventListener('focusout', () => queueMicrotask(schedule))
  rail.querySelectorAll('.actions').forEach(area => {
    area.addEventListener('mouseenter', () => { hover = true; schedule() })
    area.addEventListener('mouseleave', () => { hover = false; schedule() })
  })
  show.addEventListener('touchstart', e => {
    touch = e.touches.length === 1 ? e.touches[0] : null
    schedule()
  }, {passive:true})
  show.addEventListener('touchend', e => {
    if (!touch) return
    const dx = e.changedTouches[0].clientX - touch.clientX
    const dy = e.changedTouches[0].clientY - touch.clientY
    touch = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(current + (dx < 0 ? 1 : -1))
    else schedule()
  }, {passive:true})
  show.addEventListener('touchcancel', () => { touch = null; schedule() })
  document.addEventListener('visibilitychange',schedule)
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    }).observe(show)
  }
  motion.addEventListener('change', () => setPlaying(!motion.matches))
  position(0,false)
  setPlaying(playing)

  const modes = document.querySelectorAll('.modes button')
  modes.forEach(button => button.onclick = () => {
    modes.forEach(b => b.setAttribute('aria-pressed',String(b === button)))
    document.getElementById('catalog').classList.toggle('rows',button.id === 'rows')
  })
})()
