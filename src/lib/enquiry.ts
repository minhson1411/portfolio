import { scrollTo } from './scroll'

const EVENT = 'enquiry'

/** Takes the visitor to the contact form with the first line already written. */
export function enquire(topic: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: topic }))
  scrollTo('#contact')
}

export function onEnquiry(handler: (topic: string) => void) {
  const listen = (e: Event) => handler((e as CustomEvent<string>).detail)
  window.addEventListener(EVENT, listen)
  return () => window.removeEventListener(EVENT, listen)
}
