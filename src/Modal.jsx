import { createPortal } from 'react-dom'
import './Modal.css'

const modalRoot = document.getElementById('modal')

export function Modal({ children }) {
  return createPortal(
    <div className="modal-pozadina">
      <section className="modal" role="dialog" aria-modal="true" aria-label="Potvrda dodavanja">
        {children}
      </section>
    </div>,
    modalRoot,
  )
}
