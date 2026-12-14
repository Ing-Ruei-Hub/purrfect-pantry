import { useEffect, useRef } from 'react';
import './ThankYouDialog.css';

function ThankYouDialog({ order, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (order && !dialog.open) {
      dialog.showModal();
    } else if (!order && dialog.open) {
      dialog.close();
    }
  }, [order]);

  function closeDialog() {
    dialogRef.current.close();
  }

  return (
    <dialog className="thank-you-dialog" ref={dialogRef} onClose={onClose} aria-labelledby="thank-you-title">
      {order && (
        <>
          <button className="thank-you-dialog__close-icon" type="button" aria-label="Close" onClick={closeDialog}>
            ×
          </button>
          <h2 className="thank-you-dialog__title" id="thank-you-title">Thank you, {order.customerName}!</h2>
          <p className="thank-you-dialog__text">
            Your {order.quantity} {order.quantity === 1 ? 'bag' : 'bags'} of {order.treatName} will be
            ready for pickup tomorrow. Your total is ${order.total}.
          </p>
          <button className="thank-you-dialog__button" type="button" onClick={closeDialog}>
            Close
          </button>
        </>
      )}
    </dialog>
  );
}

export default ThankYouDialog;
