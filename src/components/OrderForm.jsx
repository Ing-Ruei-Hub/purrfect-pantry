import { useState } from 'react';
import FormField from './FormField.jsx';
import treats from '../data/treats.js';
import './OrderForm.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emptyValues = { customerName: '', email: '', treatId: '', quantity: '1', notes: '', giftWrap: false };

const validators = {
  customerName: (value) => (value.trim() ? '' : 'Please enter your name.'),
  email: (value) => {
    if (!value.trim()) {
      return 'Please enter your email.';
    }
    return EMAIL_PATTERN.test(value.trim()) ? '' : 'Please use the format name@example.com.';
  },
  treatId: (value) => (value ? '' : 'Please choose a treat.'),
  quantity: (value) => {
    const number = Number(value);
    return Number.isInteger(number) && number >= 1 && number <= 12
      ? ''
      : 'Please enter a whole number from 1 to 12.';
  },
};

function validateAll(values) {
  const errors = {};
  Object.keys(validators).forEach((name) => {
    const message = validators[name](values[name]);
    if (message) {
      errors[name] = message;
    }
  });
  return errors;
}

function describedBy(...ids) {
  const list = ids.filter(Boolean).join(' ');
  return list || undefined;
}

function OrderForm({ onOrder }) {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    setErrors((current) => ({ ...current, [name]: validators[name](value) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateAll(values);
    setErrors(newErrors);

    const firstInvalid = Object.keys(validators).find((name) => newErrors[name]);
    if (firstInvalid) {
      event.target.elements[firstInvalid].focus();
      return;
    }

    const treat = treats.find((item) => item.id === values.treatId);
    const quantity = Number(values.quantity);
    onOrder({
      id: Date.now(),
      customerName: values.customerName.trim(),
      treatName: treat.name,
      quantity,
      total: treat.price * quantity,
      giftWrap: values.giftWrap,
    });
    setValues(emptyValues);
  }

  function fieldProps(name, id, hintId) {
    return {
      className: 'order-form__input',
      id,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': errors[name] ? 'true' : undefined,
      'aria-describedby': describedBy(hintId, errors[name] && `${id}-error`),
    };
  }

  return (
    <form className="order-form" action="/orders" method="post" noValidate onSubmit={handleSubmit}>
      <FormField id="customer-name" label="Your name" isRequired error={errors.customerName}>
        <input type="text" autoComplete="name" required {...fieldProps('customerName', 'customer-name')} />
      </FormField>

      <FormField id="email" label="Email" isRequired hint="Format: name@example.com" error={errors.email}>
        <input type="email" autoComplete="email" required {...fieldProps('email', 'email', 'email-hint')} />
      </FormField>

      <FormField id="treat" label="Treat" isRequired error={errors.treatId}>
        <select required {...fieldProps('treatId', 'treat')}>
          <option value="">Please choose a treat</option>
          {treats.map((treat) => (
            <option key={treat.id} value={treat.id}>{treat.name} (${treat.price})</option>
          ))}
        </select>
      </FormField>

      <FormField id="quantity" label="Number of bags" isRequired hint="1 to 12 bags per order" error={errors.quantity}>
        <input type="number" min="1" max="12" required {...fieldProps('quantity', 'quantity', 'quantity-hint')} />
      </FormField>

      <FormField id="notes" label="Notes for our bakers">
        <textarea
          className="order-form__input"
          id="notes"
          name="notes"
          rows="3"
          value={values.notes}
          onChange={handleChange}
        />
      </FormField>

      <div className="order-form__check">
        <input
          className="order-form__checkbox"
          type="checkbox"
          id="gift-wrap"
          name="giftWrap"
          checked={values.giftWrap}
          onChange={handleChange}
        />
        <label className="order-form__check-label" htmlFor="gift-wrap">Add free gift wrapping</label>
      </div>

      <button className="call-to-action order-form__submit" type="submit">Place order</button>
    </form>
  );
}

export default OrderForm;
