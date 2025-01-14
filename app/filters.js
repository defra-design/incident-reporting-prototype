const govukPrototypeKit = require('govuk-prototype-kit')
const addFilter = govukPrototypeKit.views.addFilter

addFilter("newLine", (array) => {
    return array.toString().split(",").join("<br>")
  });