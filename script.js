// =====================
// QUANTIDADE
// =====================
const qtyInput = document.getElementById('qty-input');
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus  = document.getElementById('qty-plus');

qtyMinus.addEventListener('click', () => {
  const current = parseInt(qtyInput.value, 10);
  if (current > 1) qtyInput.value = current - 1;
});

qtyPlus.addEventListener('click', () => {
  const current = parseInt(qtyInput.value, 10);
  qtyInput.value = current + 1;
});

// =====================
// ACCORDION
// =====================
const accordionHeader  = document.getElementById('desc-toggle');
const accordionContent = document.getElementById('desc-content');

// Set initial max-height so the open animation works correctly
accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';

accordionHeader.addEventListener('click', () => {
  const isExpanded = accordionHeader.getAttribute('aria-expanded') === 'true';

  if (isExpanded) {
    // Collapse
    accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
    // Force reflow
    accordionContent.offsetHeight; // eslint-disable-line no-unused-expressions
    accordionContent.classList.add('collapsed');
    accordionHeader.setAttribute('aria-expanded', 'false');
  } else {
    // Expand
    accordionContent.classList.remove('collapsed');
    accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
    accordionHeader.setAttribute('aria-expanded', 'true');
  }
});
