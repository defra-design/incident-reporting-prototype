module.exports = (router) => {

    router.post('/location-option', function (req, res) {
    let answer = req.session.data['location-option'];
    if (answer == "map"){
        res.redirect("fishing/location-map")
    } else if (answer == "desc") {
        res.redirect("fishing/location-desc")
    }
    })

    router.post('/current', function (req, res) {
    let answer = req.session.data['current'];
    if (answer == "yes"){
        res.redirect("fishing/current-number")
    } else {
        res.redirect("fishing/description")
    }
    })




// router.post('/fishing-reason-answer', function (req, res) {

//   var whyillegal = req.session.data['fish-illegality']

//   if (whyillegal.includes("equipment")){
//       res.redirect("fishing/equipment")
//   } else {
//       res.redirect("fishing/type-of-fish")
//   }
// })





// router.post('/caughtorkilled-answer', function (req, res) {

//   var fishtaken = req.session.data['fish-taken']

//   if (fishtaken == 'yes'){
//     res.redirect('fishing/number-of-fish')
//   }
//   else {
//       res.redirect("fishing/otherInfo")
//   }
// })





// router.post('/caughtorkilled-answer-new', function (req, res) {

//   var fishtaken = req.session.data['fish-taken']

//   if (fishtaken == 'no'){
//     res.redirect('fishing/otherInfo')
//   }
//   else {
//       res.redirect("fishing/otherInfo")
//   }
// })





// router.post('/fishing-current-answer', function (req, res) {

//   var ongoing = req.session.data['ongoing']

//   if (ongoing == 'yes'){
//       res.redirect('fishing/reportreason')
//   }
//   else {
//       res.redirect("fishing/when")
//   }
// })





// router.post('/fish-type-answer', function (req, res) {

//   var fishtype = req.session.data['fish-type']

//   if (fishtype.includes("salmon")){
//       res.redirect("fishing/number-of-fish")
//   }
//   else {
//       res.redirect("fishing/caughtorkilled")
//   }
// })

};

