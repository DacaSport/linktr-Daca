const year = new Date().getFullYear()
document.querySelector('footer time').textContent = year

const share = document.querySelector('.share')
const news = document.body.classList.contains('news')
const local = location.protocol === 'file:'
const title = news ? 'Daca Noticias' : 'Daca Sport'

// En una vista local el archivo no es accesible desde otro equipo.
// En la web se comparte siempre la página activa sin parámetros de seguimiento.
const destination = local
  ? document.querySelector(news ? '.channel' : '.catalog').href
  : location.href.split(/[?#]/)[0]
const heading = local
  ? (news ? 'Compartir canal oficial' : 'Compartir catálogo')
  : 'Compartir ' + title
share.title = heading
share.setAttribute('aria-label', heading)

const dialog = document.createElement('dialog')
dialog.setAttribute('aria-labelledby', 'share-title')
dialog.innerHTML = `
  <button type="button" class="control" aria-label="Cerrar">×</button>
  <h2 id="share-title"></h2>
  <input readonly aria-label="Enlace para compartir">
  <button type="button" class="copy" aria-live="polite">Copiar enlace</button>
  <a target="_blank" rel="noopener">Compartir por WhatsApp</a>
`
document.body.append(dialog)
const input = dialog.querySelector('input')
const copy = dialog.querySelector('.copy')
dialog.querySelector('h2').textContent = heading
input.value = destination
dialog.querySelector('a').href = 'https://wa.me/?text=' + encodeURIComponent(title + ' · ' + destination)
dialog.querySelector('.control').onclick = () => dialog.close()
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return
  const { left, top, right, bottom } = dialog.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    dialog.close()
  }
})
input.addEventListener('click', () => input.select())
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(destination)
    copy.textContent = '¡Enlace copiado!'
  } catch {
    input.focus()
    input.select()
    copy.textContent = 'Copia el enlace seleccionado'
  }
})

share.addEventListener('click', async () => {
  if (navigator.share && !local) {
    try {
      await navigator.share({ title: document.title, url: destination })
      return
    } catch (error) {
      if (error.name === 'AbortError') return
    }
  }
  copy.textContent = 'Copiar enlace'
  dialog.showModal()
})
share.hidden = false
