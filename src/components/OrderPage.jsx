import { useState } from 'react';
import OrderForm from './OrderForm.jsx';
import OrderHistory from './OrderHistory.jsx';
import ThankYouDialog from './ThankYouDialog.jsx';
import './OrderPage.css';

function OrderPage({ orders, onAddOrder }) {
  const [lastOrder, setLastOrder] = useState(null);

  function handleOrder(order) {
    onAddOrder(order);
    setLastOrder(order);
  }

  return (
    <>
      <h1 className="page-title">Order treats</h1>
      <p className="page-intro">Order today and pick up your fresh bag tomorrow.</p>

      <div className="order-page__layout">
        <OrderForm onOrder={handleOrder} />
        <OrderHistory orders={orders} />
      </div>

      <ThankYouDialog order={lastOrder} onClose={() => setLastOrder(null)} />
    </>
  );
}

export default OrderPage;
