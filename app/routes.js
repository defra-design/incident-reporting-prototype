//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

const flash = require('connect-flash')
router.use(flash())

router.all('*', (req, res, next) => {
  res.locals.flash = req.flash('success')
  next()
})

// Start folder specific routes
router.use('/iteration-01', require('./views/iteration-01/_routes'));
router.use('/iteration-02', require('./views/iteration-02/_routes'));
router.use('/iteration-03', require('./views/iteration-03/_routes'));
router.use('/iteration-04', require('./views/iteration-04/_routes'));
router.use('/iteration-05', require('./views/iteration-05/_routes'));
router.use('/iteration-06', require('./views/iteration-06/_routes'));
router.use('/iteration-07', require('./views/iteration-07/_routes'));
router.use('/iteration-08', require('./views/iteration-08/_routes'));
router.use('/iteration-09', require('./views/iteration-09/_routes'));
router.use('/iteration-10', require('./views/iteration-10/_routes'));
router.use('/iteration-11', require('./views/iteration-11/_routes'));
router.use('/iteration-12', require('./views/iteration-12/_routes'));
router.use('/iteration-13', require('./views/iteration-13/_routes'));
router.use('/iteration-14', require('./views/iteration-14/_routes'));
router.use('/version-015', require('./views/version-015/_routes'));
router.use('/version-016', require('./views/version-016/_routes'));
router.use('/mvp-design', require('./views/mvp-design/_routes'));
// current sprint, remember to add older sprint when adding a new folder!

router.use('/current', require('./views/current/_routes'));

router.post('/site-finder', function (req, res) {
  const answer = req.session.data['location-method']

  if (answer == 'map') {
    res.redirect('/current/search/site-finder-map')
  } else if (answer == 'list') {
    res.redirect('/current/search/site-finder-list')
  } else {
    res.redirect('/current/search/site-address')
  }
})

// Report manager MVP
require("./views/current/routes-rm-mvp/report--reports")(router);
require("./views/current/routes-rm-mvp/report--addcat")(router);
require("./views/current/routes-rm-mvp/report--addlocation")(router);
require("./views/current/routes-rm-mvp/report--checkcat")(router);
require("./views/current/routes-rm-mvp/report--manualadd")(router);
require("./views/current/routes-rm-mvp/report--reject")(router);
require("./views/current/routes-rm-mvp/report--sendtoNIRS")(router);
require("./views/current/routes-rm-mvp/report--completeInNIRS")(router);

// Report manager testing
require("./views/current/routes-rm-test/report--reports")(router);
require("./views/current/routes-rm-test/report--passing")(router);
require("./views/current/routes-rm-test/report--addcat")(router);
require("./views/current/routes-rm-test/report--addlocation")(router);
require("./views/current/routes-rm-test/report--checkcat")(router);
require("./views/current/routes-rm-test/report--manualadd")(router);
require("./views/current/routes-rm-test/report--reject")(router);
require("./views/current/routes-rm-test/report--reject-auto-email")(router);
require("./views/current/routes-rm-test/report--sendtoNIRS")(router);
require("./views/current/routes-rm-test/report--completeInNIRS")(router);
require("./views/current/routes-rm-test/iws")(router);
