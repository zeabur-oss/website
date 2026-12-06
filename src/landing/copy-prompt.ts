// Copies a prompt and says in the button's tooltip whether the copy worked. The button sits in a
// `.command` block that holds the messages, and its tooltip is the next element.

const timers = new WeakMap<HTMLElement, number>()
let lastMessage = ""

function report(button: HTMLElement, ok: boolean) {
  const tip = button.nextElementSibling
  const block = button.closest<HTMLElement>(".command")
  if (!tip || !block) return
  clearTimeout(timers.get(button))
  button.removeAttribute("data-copied")
  let message = (ok ? block.dataset.copyDone : block.dataset.copyFailed) ?? ""
  // VoiceOver skips a message equal to the one before it.
  if (message === lastMessage) message += " "
  lastMessage = message
  tip.textContent = ""
  if (ok) button.setAttribute("data-copied", "")
  requestAnimationFrame(() => (tip.textContent = message))
  timers.set(
    button,
    window.setTimeout(() => {
      button.removeAttribute("data-copied")
      tip.textContent = ""
    }, 2000),
  )
}

export async function copyPrompt(button: HTMLElement, target: HTMLElement) {
  // textContent, not innerText: the prompt can sit in a closed <details>.
  const text = target.textContent?.trim()
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    report(button, true)
  } catch {
    report(button, false)
  }
}
