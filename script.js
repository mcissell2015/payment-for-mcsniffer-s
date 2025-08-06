let totalCost = 0;

  // Function to add fries
  function addfries() {
    const friesPrice = 2.50; // Set the price for fries
    totalCost += friesPrice;
    updateCostDisplay();
  }

  // Function to add nuggets
  function addnuggets() {
    const nuggetsPrice = 3.00; // Set the price for nuggets
    totalCost += nuggetsPrice;
    updateCostDisplay();
  }

  // Function to update the displayed cost
  function updateCostDisplay() {
    document.getElementById('cost').textContent = `$${totalCost.toFixed(2)}`;
  }