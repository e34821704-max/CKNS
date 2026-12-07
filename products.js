    /* ============ PRODUCT CARD QTY SELECTOR ============ */
    .qty-selector {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-top: 12px;
      background: #f8f5f1;
      border-radius: 40px;
      padding: 4px;
      width: fit-content;
      margin-left: auto;
      margin-right: auto;
    }
    .qty-btn-sm {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid #e4ddd6;
      background: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.65rem;
      color: var(--ink);
      transition: all 0.2s;
    }
    .qty-btn-sm:hover {
      background: var(--ink);
      color: white;
      border-color: var(--ink);
    }
    .qty-input {
      width: 30px;
      text-align: center;
      border: none;
      background: transparent;
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--ink);
      font-family: 'Inter', sans-serif;
      -moz-appearance: textfield;
    }
    .qty-input::-webkit-outer-spin-button,
    .qty-input::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
