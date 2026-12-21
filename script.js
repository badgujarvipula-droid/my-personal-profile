const stages = [
  [
    "Pretreatment",
    "I calculate chemical doses, size equipment and evaluate clarification and filtration options to protect downstream membranes.",
    "neom"
  ],
  [
    "Ultrafiltration",
    "I use DuPont WAVE for ultrafiltration modeling. In the lab, I studied how solids concentration affects membrane performance.",
    "research"
  ],
  [
    "Reverse osmosis",
    "I model membrane performance with Hydranautics IMSDesign and use water balances and hydraulic calculations to size equipment.",
    "effluent"
  ],
  [
    "Evaporation",
    "I evaluate evaporation alternatives using capital and operating costs and review equipment for concentrate handling and salt recovery.",
    "thermal"
  ]
]
const one = selector => document.querySelector(selector)
const menu = one('.hamb')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  one('nav').classList.toggle('open',open)
}
menu.onclick = () => toggleMenu(!one('nav').classList.contains('open'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false)
})

function choices(group, select) {
  const buttons = document.querySelectorAll(group+' button')
  buttons.forEach((button,index) => {
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b===button)))
      select(index,button.textContent.trim())
    }
  })
}
choices('.filters',(_,filter) => {
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = filter !== 'All' && card.dataset.category !== filter
  })
})
choices('.steps',index => {
  const [,description,target] = stages[index]
  one('.result p').textContent = description
  one('.result a').href = '#'+target
})

const dialog = one('dialog')
function showCase() {
  const template = document.getElementById('case-'+location.hash.slice(1))
  if (!template) return dialog.close()
  dialog.replaceChildren(template.content.cloneNode(true))
  dialog.showModal()
  dialog.scrollTop = 0
  dialog.querySelector('.close').onclick = closeCase
}
function closeCase() {
  dialog.close()
  history.replaceState(null,'',location.href.split('#')[0])
}
dialog.oncancel = closeCase
dialog.onclick = event => { if (event.target===dialog) closeCase() }
window.addEventListener('hashchange',showCase)
showCase()
