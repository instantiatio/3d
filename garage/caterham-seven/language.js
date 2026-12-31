// Use the embedded viewer's own translator once the 3D controls are ready.
(() => {
  const key = 'instantiatio.garage.lang'
  const button = document.getElementById('lang')
  const notice = document.getElementById('notice')
  function preference() {
    try { return localStorage.getItem(key) === 'ru' ? 'ru' : 'en' }
    catch { return 'en' }
  }
  function restore() {
    const lang = preference()
    if (!document.body.dataset.ready) {
      if (lang === 'ru' && /^(Loading|Could not open)/.test(notice.textContent)) {
        notice.textContent = notice.textContent.startsWith('Could not open')
          ? 'Не удалось открыть модель. Проверьте поддержку WebGL 2 и обновите страницу.'
          : 'Загружаю модель…'
      }
      return
    }
    observer.disconnect()
    if (document.documentElement.lang !== lang) button.click()
    button.lang = lang === 'ru' ? 'en' : 'ru'
  }
  const observer = new MutationObserver(restore)
  observer.observe(document.body, {attributes: true, attributeFilter: ['data-ready']})
  observer.observe(notice, {childList: true})
  document.addEventListener('click', event => {
    if (event.target !== button || !event.isTrusted) return
    const lang = document.documentElement.lang
    button.lang = lang === 'ru' ? 'en' : 'ru'
    try { localStorage.setItem(key, lang) } catch {}
  })
  restore()
  addEventListener('pageshow', restore)
})()
