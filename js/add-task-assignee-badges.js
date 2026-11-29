/**
 * Displays up to four assignee badges and a counter for the remaining people.
 * The counter's tooltip lists all selected names.
 * @returns {void}
 */
/**
 * Displays up to four assignee badges and a counter for the remaining people.
 * The counter's tooltip lists all selected names.
 * @returns {void}
 */
function renderSelectedContactBadges() {
  const badges = document.getElementById("selected-contact-badges");
  const selected = [
    ...document.querySelectorAll(
      '#contact_list input[type="checkbox"]:checked',
    ),
  ];
  badges.replaceChildren();

  for (const checkbox of selected.slice(0, 4)) {
    badges.append(createSelectedContactBadge(checkbox));
  }
  if (selected.length > 4)
    badges.append(createSelectedContactsCounter(selected));
}


/**
 * Creates a badge for a selected contact.
 * @param {HTMLInputElement} checkbox - The selected contact checkbox.
 * @returns {HTMLSpanElement} The contact badge.
 */
function createSelectedContactBadge(checkbox) {
  const badge = document.createElement("span");
  badge.className = "selected-contact-badge";
  badge.textContent = checkbox.dataset.shortcut;
  badge.style.backgroundColor = checkbox.dataset.shortcutColor;
  badge.title = checkbox.dataset.name;
  return badge;
}


/**
 * Creates a counter for additional selected contacts.
 * @param {HTMLInputElement[]} selected - All selected contact checkboxes.
 * @returns {HTMLButtonElement} The counter button.
 */
function createSelectedContactsCounter(selected) {
  const counter = document.createElement("button");
  counter.type = "button";
  counter.className = "selected-contact-badge selected-contact-badge--more";
  counter.textContent = `+${selected.length - 4}`;
  counter.setAttribute("aria-label", "Show all selected people");
  attachSelectedContactsTooltip(counter, selected);
  return counter;
}


/**
 * Attaches a tooltip displaying all selected contact names.
 * @param {HTMLButtonElement} counter - The counter button.
 * @param {HTMLInputElement[]} selected - All selected contact checkboxes.
 * @returns {void}
 */
function attachSelectedContactsTooltip(counter, selected) {
  const tooltip = document.createElement("span");
  tooltip.id = "selected-contacts-tooltip";
  tooltip.className = "selected-contacts-tooltip";
  tooltip.setAttribute("role", "tooltip");
  tooltip.textContent = selected
    .map((checkbox) => checkbox.dataset.name)
    .join("\n");
  counter.setAttribute("aria-describedby", tooltip.id);
  counter.append(tooltip);
  counter.onmouseenter = () => positionSelectedContactsTooltip(counter);
  counter.onfocus = () => positionSelectedContactsTooltip(counter);
}


/**
 * Positions the selected contacts tooltip within the viewport.
 * @param {HTMLButtonElement} counter - The button containing the tooltip.
 * @returns {void}
 */
function positionSelectedContactsTooltip(counter) {
  const tooltip = counter.querySelector(".selected-contacts-tooltip");
  const bounds = counter.getBoundingClientRect();
  const left = Math.max(
    8,
    Math.min(bounds.left, window.innerWidth - tooltip.offsetWidth - 8),
  );
  const top = Math.max(
    8,
    Math.min(bounds.bottom, window.innerHeight - tooltip.offsetHeight - 8),
  );

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}
