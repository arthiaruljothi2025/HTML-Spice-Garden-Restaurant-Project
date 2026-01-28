document.addEventListener("DOMContentLoaded", function () {
  let allMenuItems = [];

  function fetchMenu() {
    axios.get('http://localhost:3001/menu')
      .then(response => {
        if (response.data && Array.isArray(response.data)) {
          allMenuItems = response.data;
          displayMenuItems(allMenuItems);
        } else {
          console.error('Invalid format in menu.json:', response.data);
        }
      })
      .catch(error => {
        console.error('Error loading menu:', error);
      });
  }

  function displayMenuItems(menuItems) {
    const tableBody = document.getElementById('menu-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    menuItems.forEach(item => {
      const row = `
        <tr>
          <td>${item.itemName}</td>
          <td>${item.price}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  }

  function filterMenuByCategory(category) {
    const filtered = category === 'All'
      ? allMenuItems
      : allMenuItems.filter(item => item.category === category);
    displayMenuItems(filtered);
  }

  const categoryFilter = document.getElementById('category-filter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', function () {
      filterMenuByCategory(this.value);
    });
  } else {
    console.warn("No element with ID 'category-filter' found.");
  }

  fetchMenu();
});
