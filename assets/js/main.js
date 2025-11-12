
document.addEventListener('DOMContentLoaded', () => {
  const hamb = document.querySelector('.hamb')
  const menu = document.querySelector('.menu')
  if (hamb) hamb.addEventListener('click', () => {
    const show = getComputedStyle(menu).display === 'none'
    menu.style.display = show ? 'flex' : 'none'
    menu.style.flexDirection = 'column'
    menu.style.gap = '12px'
    menu.style.padding = '12px 0'
  })
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}) }
    })
  })
})
