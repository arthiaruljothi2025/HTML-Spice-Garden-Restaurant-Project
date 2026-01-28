// Write JS code to dynamically add order form fields 
function addOrderRow() {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><input type="text" class="category" required></td>
        <td><input type="text" class="itemName" required></td>
        <td><input type="number" class="price" value="0" min="0" required></td>
        <td><input type="number" class="quantity" value="0" min="0" required></td>
        <td><input type="text" class="subtotal" value="0" readonly></td>
      `;
      orderItemsBody.appendChild(row);

      const priceField = row.querySelector('.price');
      const quantityField = row.querySelector('.quantity');

      [priceField, quantityField].forEach(input => {
        input.addEventListener('input', () => {
          const price = parseFloat(priceField.value || 0);
          const qty = parseFloat(quantityField.value || 0);
          const subtotal = price * qty;
          row.querySelector('.subtotal').value = subtotal.toFixed(2);
          calculateTotal();
        });
      });
    }

// Write JS function to submit and persist the order details using Axios API

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  // Clear all errors
  document.querySelectorAll('.error').forEach(e => e.textContent = '');

  let valid = true;

  const orderId = document.getElementById('orderId').value.trim();
  const name = document.getElementById('customerName').value.trim();
  const email = document.getElementById('emailId').value.trim();
  const phone = document.getElementById('contactNumber').value.trim();
  const date = document.getElementById('orderDate').value.trim();
  const address = document.getElementById('address').value.trim();

  if (!orderId) {
    document.getElementById('orderIdError').textContent = 'Order Id is required';
    valid = false;
  }
  if (!name) {
    document.getElementById('nameError').textContent = 'Customer Name is required';
    valid = false;
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    document.getElementById('emailError').textContent = 'Valid Email is required';
    valid = false;
  }
  if (!phone || !/^\d{10}$/.test(phone)) {
    document.getElementById('contactError').textContent = 'Valid 10-digit Contact Number is required';
    valid = false;
  }
  if (!date) {
    document.getElementById('dateError').textContent = 'Order Date is required';
    valid = false;
  }
  if (!address) {
    document.getElementById('addressError').textContent = 'Address is required';
    valid = false;
  }

  const itemRows = orderItemsBody.querySelectorAll('tr');
  if (itemRows.length === 0) {
    alert('Please add at least one item to the order.');
    valid = false;
  }

  const items = [];
  let mainCourseCount = 0;

  itemRows.forEach((row, index) => {
    const category = row.querySelector('.category').value.trim();
    const itemName = row.querySelector('.itemName').value.trim();
    const price = parseFloat(row.querySelector('.price').value || 0);
    const quantity = parseFloat(row.querySelector('.quantity').value || 0);
    const subtotal = parseFloat(row.querySelector('.subtotal').value || 0);

    if (!category || !itemName || price <= 0 || quantity <= 0) {
      alert(`Please fill valid details for item ${index + 1}`);
      valid = false;
    } else {
      items.push({ category, itemName, price, quantity, subtotal });

      // Count "main course" items
      if (category.toLowerCase() === 'main course') {
        mainCourseCount += quantity;
      }
    }
  });

  if (!valid) return;

  const totalAmount = parseFloat(document.getElementById('totalAmount').value || 0);

  const orderData = {
    orderId,
    customerName: name,
    emailId: email,
    contactNumber: phone,
    orderDate: date,
    address,
    totalAmount,
    items
  };

  try {
    const response = await axios.post('http://localhost:3002/order', orderData);
    
    let message = 'Order Submitted Successfully!';

    if (mainCourseCount >= 2) {

      message += '\nThe order is eligible for a free soft drink!'+
      '\nTotal Amount to be paid:INR'+totalAmount ;
    }else{
       message += '\nTotal Amount to be paid:INR'+totalAmount ;
    }

    alert(message);

    form.reset();
    orderItemsBody.innerHTML = '';
    totalAmountField.value = '0';

  } catch (error) {
    console.error('Error submitting order:', error);
    alert('Failed to submit order. Please try again.');
  }
});


