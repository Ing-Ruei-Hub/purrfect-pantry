import './OrderHistory.css';

function OrderHistory({ orders }) {
  return (
    <section className="order-history" aria-labelledby="order-history-title">
      <h2 className="order-history__title" id="order-history-title">Your orders this visit</h2>
      {orders.length === 0 ? (
        <p className="order-history__empty">No orders yet. Your orders will show up here.</p>
      ) : (
        <table className="order-history__table">
          <thead>
            <tr className="order-history__row">
              <th className="order-history__heading" scope="col">Treat</th>
              <th className="order-history__heading" scope="col">Bags</th>
              <th className="order-history__heading" scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr className="order-history__row" key={order.id}>
                <td className="order-history__cell">
                  {order.treatName}
                  {order.giftWrap && <span className="order-history__note"> (gift wrapped)</span>}
                </td>
                <td className="order-history__cell">{order.quantity}</td>
                <td className="order-history__cell">${order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default OrderHistory;
