// ===============================
// JavaScript Principal
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  console.log("Sistema MVC carregado com sucesso! 🚀")

  // Adicionar animações suaves nos cards
  const cards = document.querySelectorAll(".feature-card, .product-card, .stat-card")

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "0"
          entry.target.style.transform = "translateY(20px)"

          setTimeout(() => {
            entry.target.style.transition = "all 0.5s ease"
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }, 100)
        }
      })
    },
    { threshold: 0.1 },
  )

  cards.forEach((card) => observer.observe(card))

  // Confirmar ações importantes
  const deleteForms = document.querySelectorAll("form[data-confirm]")
  deleteForms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      if (!confirm(this.dataset.confirm)) {
        e.preventDefault()
      }
    })
  })
})

// Função auxiliar para formatar datas
function formatarData(dataString) {
  const data = new Date(dataString)
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

// Função para mostrar mensagens de feedback
function mostrarMensagem(mensagem, tipo = "success") {
  const alert = document.createElement("div")
  alert.className = `alert alert-${tipo}`
  alert.textContent = mensagem
  alert.style.position = "fixed"
  alert.style.top = "20px"
  alert.style.right = "20px"
  alert.style.zIndex = "9999"
  alert.style.minWidth = "300px"

  document.body.appendChild(alert)

  setTimeout(() => {
    alert.style.opacity = "0"
    alert.style.transition = "opacity 0.5s"
    setTimeout(() => alert.remove(), 500)
  }, 3000)
}
