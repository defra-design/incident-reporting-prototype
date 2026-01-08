//
// For guidance on how to add JavaScript see:
// https://prototype-kit.service.gov.uk/docs/adding-css-javascript-and-images
//

window.GOVUKPrototypeKit.documentReady(() => {

  

//
// For guidance on how to add JavaScript see:
// https://prototype-kit.service.gov.uk/docs/adding-css-javascript-and-images
//

window.GOVUKPrototypeKit.documentReady(() => {
  // Photo reveal on hover
  const photoOverlay = document.getElementById('photoRevealOverlay')
  const photoContainer = document.querySelector('.photo-reveal-container')
  const photoToggle = document.querySelector('.govuk-js-photo-toggle')

  if (photoOverlay && photoContainer) {
    photoContainer.addEventListener('mousemove', (e) => {
      if (photoContainer.classList.contains('unblurred')) return
      const rect = photoContainer.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      photoOverlay.style.clipPath = `circle(65px at ${x}px ${y}px)`
    })

    photoContainer.addEventListener('mouseleave', () => {
      if (photoContainer.classList.contains('unblurred')) return
      photoOverlay.style.clipPath = 'circle(0px at 50% 50%)'
    })
  }

  if (photoToggle && photoContainer) {
    photoToggle.addEventListener('click', (e) => {
      e.preventDefault()
      const isUnblurred = photoContainer.classList.toggle('unblurred')
      if (isUnblurred) {
        photoToggle.textContent = 'Hide photo'
        photoToggle.setAttribute('aria-pressed', 'true')
        // hide overlay
        photoOverlay.style.clipPath = 'circle(0px at 50% 50%)'
      } else {
        photoToggle.textContent = 'Show photo'
        photoToggle.setAttribute('aria-pressed', 'false')
      }
    })
  }
})



})
