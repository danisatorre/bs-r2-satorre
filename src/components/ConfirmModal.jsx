import { useEffect } from 'react'

export default function ConfirmModal({ titulo, mensaje, onConfirmar, onCancelar }) {
  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'Escape') onCancelar()
    }
    document.addEventListener('keydown', alPulsarTecla)
    return () => document.removeEventListener('keydown', alPulsarTecla)
  }, [onCancelar])

  return (
    <>
      <div
        className="modal show d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
        onClick={onCancelar}
      >
        {/* stopPropagation evita que un clic dentro del cuadro lo cierre */}
        <div
          className="modal-dialog modal-dialog-centered"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title h5" id="titulo-modal">{titulo}</h2>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCancelar} />
            </div>
            <div className="modal-body titulo-tarea">{mensaje}</div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onCancelar} autoFocus>
                Cancelar
              </button>
              <button type="button" className="btn btn-danger" onClick={onConfirmar}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  )
}