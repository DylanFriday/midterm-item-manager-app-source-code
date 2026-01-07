import './item-manager-app.css';

import { useState, useRef } from 'react';

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from '../assets/flatware.svg';
import applianceLogo from '../assets/electrical_services.svg';

function ItemManager() {
  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  // You must use this ref for the item name input
  const itemName = useRef(null);

  //TODO: Your code goes here
  const itemCategory = useRef(null);
  const itemPrice = useRef(null);

  const handleAddItem = () => {
    const name = itemName.current.value.trim();
    const category = itemCategory.current.value;
    const priceRaw = itemPrice.current.value.trim(); // Get raw text string

    // 1. Validation Logic
    if (!name) {
      setErrorMsg('Item name must not be empty');
      return;
    }

    const isDuplicate = items.some(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );
    if (isDuplicate) {
      setErrorMsg('Item must not be duplicated');
      return;
    }

    if (!category) {
      setErrorMsg('Please select a category');
      return;
    }

    // --- Price Validation for type="text" ---
    // parseFloat returns NaN if the string isn't a valid number
    const priceValue = parseFloat(priceRaw);

    if (priceRaw === '' || isNaN(priceValue) || priceValue < 0) {
      setErrorMsg('Price must not be less than 0');
      return;
    }
    // ----------------------------------------

    // Success: Clear error and add item
    setErrorMsg('');
    const newId =
      items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;

    const newItem = {
      id: newId,
      name: name,
      category: category,
      price: priceValue, // Store the converted number
    };

    setItems([...items, newItem]);

    // Reset inputs
    itemName.current.value = '';
    itemCategory.current.value = '';
    itemPrice.current.value = '';
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const getCategoryIcon = (category) => {
    if (category === 'Stationary') return stationaryLogo;
    if (category === 'Kitchenware') return kitchenwareLogo;
    if (category === 'Appliance') return applianceLogo;
    return null;
  };

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">Item Management</div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/*
             * TODO: Your code goes here
             * !!! IMPORTANT !!!
             * - All items must be listed here (above the form row).
             * - Your input form must be implemented as the LAST row in this table.
             */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <img
                    src={getCategoryIcon(item.category)}
                    alt={item.category}
                    width="25"
                  />
                </td>
                <td>{item.price}</td>
                <td>
                  <img
                    src={deleteLogo}
                    alt="delete"
                    onClick={() => handleDelete(item.id)}
                    style={{ cursor: 'pointer' }}
                  />
                </td>
              </tr>
            ))}
            <tr>
              <td></td>
              <td id="name">
                <input type="text" ref={itemName} />
              </td>
              <td>
                <select ref={itemCategory}>
                  <option value=""></option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input type="text" ref={itemPrice} />
              </td>
              <td>
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message">
        {/* You MUST display the errorMsg state here. */}
        {errorMsg}
      </div>
    </>
  );
}

export default ItemManager;
