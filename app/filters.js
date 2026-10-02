const govukPrototypeKit = require('govuk-prototype-kit')
const addFilter = govukPrototypeKit.views.addFilter

addFilter("newLine", (array) => {
    return array.toString().split(",").join("<br>")
  });

addFilter("tagStyle", (cat) => {
  switch (cat) {
    case "Cat 1":
      return '<strong class="govuk-tag govuk-tag--red">Cat 1</strong>';

    case "Cat 2":
      return '<strong class="govuk-tag govuk-tag--yellow">Cat 2</strong>';

    case "Cat 3":
      return '<strong class="govuk-tag govuk-tag--green">Cat 3</strong>';

    case "Cat 4":
      return '<strong class="govuk-tag govuk-tag--blue">Cat 4</strong>';

    case "To be cat":
      return '<strong class="govuk-tag tobe-cat govuk-tag--grey">To be categorised</strong>';

    case "No cat":
      return '<strong class="govuk-tag no-cat-tag">No category</strong>';

    default:
      return '<strong class="govuk-tag no-cat-tag">No category</strong>';
  }
});

addFilter("filled", (value) => {
  const parts = Array.isArray(value) ? value : [value]
  return parts
    .filter(item => item != null)
    .map(item => String(item).trim())
    .filter(Boolean)
    .join("")
});

addFilter("dateToday", () => {
  const today = new Date();
  return {
    day: today.getDate(),
    month: today.getMonth() + 1,
    year: today.getFullYear()
  };
});