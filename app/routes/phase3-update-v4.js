const govukPrototypeKit = require('govuk-prototype-kit');
const router = govukPrototypeKit.requests.setupRouter()


// ****** FILTERS *****


// INDEX ******* REMOVE JOURNEY FILTER *******

router.post('/index', function(request, response) {

  var roePrototypeScenario = request.session.data['roe-prototype-scenario']
  if (roePrototypeScenario == "update"){
      response.redirect("/index-update")
  } else {
      response.redirect("/index-remove")
  }
})

router.post('/phase-3/update-v4/04-do-any-beneficial-owners-or-managing-officers-have-their-personal-information-protected-at-companies-house', function(req, res) {

  var secureRegister = req.session.data['secure-register']

  if (secureRegister === 'yes') {
    res.redirect('/phase-3/update-v4/05-youll-need-to-file-an-update-statement-using-the-paper-form')
  } else {
    res.redirect('/phase-3/update-v4/08-before-you-start')
  }

})





// Clear all data in session
router.post('/phase-3/update-v4/04-do-any-beneficial-owners-or-managing-officers-have-their-personal-information-protected-at-companies-house', function(req, res) {

  var secureRegister = req.session.data['secure-register']

  if (secureRegister === 'yes') {
    res.redirect('/phase-3/update-v4/05-youll-need-to-file-an-update-statement-using-the-paper-form')
  } else {
    res.redirect('/phase-3/update-v4/08-before-you-start')
  }

})





router.post('/phase-3/update-v4/19-who-is-completing-this-update-1', function(req, res) {

  var whoIsFiling = req.session.data['who-is-filing']

  if (whoIsFiling === 'agent') {
    res.redirect('/phase-3/update-v4/20-complete-this-statement-to-confirm-that-verification-checks-have-been-completed')
  } else {
    res.redirect('/phase-3/update-v4/21-tell-us-about-the-uk-regulated-agent-that-carried-out-verification-checks')
  }

})

router.post('/phase-3/update-v4/do-you-own-any-land', function(req, res) {

  var ownsUkLandOrProperty = req.session.data['ownsUkLandOrProperty']

  if (ownsUkLandOrProperty === 'yes') {
    res.redirect('/phase-3/update-v4/19-who-is-completing-this-update-1')
  } else {
    res.redirect('')
  }

})


router.post('/phase-3/update-v4/do-you-own-any-land-2', function(req, res) {

  var makeChanges = req.session.data['make-changes']

  if (makeChanges === 'yes') {
    res.redirect('/phase-3/update-v4/location-of-land-2')
  } else {
    res.redirect('/phase-3/update-v4/36-check-your-answers-before-submitting')
  }

})




router.post('/phase-3/update-v4/19-who-is-completing-this-update-1', function(req, res) {

  var whoIsFiling = req.session.data['who-is-filing']

  if (whoIsFiling === 'agent') {
    res.redirect('/phase-3/update-v4/20-complete-this-statement-to-confirm-that-verification-checks-have-been-completed')
  } else {
    res.redirect('/phase-3/update-v4/21-tell-us-about-the-uk-regulated-agent-that-carried-out-verification-checks')
  }

})

router.post('/phase-3/update-v4/do-you-own-any-land', function(req, res) {

  var makeChanges = req.session.data['make-changes']

  if (makeChanges === 'yes') {
    res.redirect('/phase-3/update-v4/location-of-land')
  } else {
    res.redirect('/phase-3/update-v4/36-check-your-answers-before-submitting')
  }

})

router.post('/phase-3/update-v4/do-you-own-any-land-2', function(req, res) {

  var makeChanges = req.session.data['make-changes']

  if (makeChanges === 'yes') {
    res.redirect('/phase-3/update-v4/location-of-land-2')
  } else {
    res.redirect('/phase-3/update-v4/36-check-your-answers-before-submitting')
  }

})



// 02 ******* SAVED FILING FILTER *******
router.post('/remove-phase3-v1/02-do-you-want-to-continue-with-a-saved-filing', function(request, response) {

  var savedFiling = request.session.data['saved-filing']
  if (savedFiling == "yes"){
      response.redirect("/remove-phase3-v1/03-your-filings")
  } else {
      response.redirect("/remove-phase3-v1/06a-entity-sold-all-land")
  }
})



// 06A ******* SOLD LAND FILTER *******
router.post('/remove-phase3-v1/06a-entity-sold-all-land', function(request, response) {

  var entitySoldLand = request.session.data['entity-sold-land']
  if (entitySoldLand == "yes"){
      response.redirect("/remove-phase3-v1/06b-is-the-overseas-entity-registered-as-the-owner")
  } else {
      response.redirect("/remove-phase3-v1/06c-you-cannot-apply-to-remove-this-overseas-entity")
  }
})



// 06B ******* REMOVED FROM LAND REG D FILTER *******
router.post('/remove-phase3-v1/06b-is-the-overseas-entity-registered-as-the-owner', function(request, response) {

  var ownerDisposed = request.session.data['owner-disposed']
  if (ownerDisposed == "no"){
      response.redirect("/remove-phase3-v1/04-do-any-beneficial-owners-or-managing-officers-have-their-personal-information-protected-at-companies-house")
  } else {
      response.redirect("/remove-phase3-v1/06c-you-cannot-apply-to-remove-this-overseas-entity")
  }
})




// 04 ******* PROTECTED FILTER *******
router.post('/remove-phase3-v1/04-do-any-beneficial-owners-or-managing-officers-have-their-personal-information-protected-at-companies-house', function(request, response) {

  var secureRegister = request.session.data['secure-register']
  if (secureRegister == "yes"){
      response.redirect("/remove-phase3-v1/05-youll-need-to-file-an-update-statement-using-the-paper-form")
  } else {
      response.redirect("/remove-phase3-v1/06-are-there-any-trusts-involved-in-this-overseas-entity")
  }
})






// 06 ******* TRUSTS INVOLVED FILTER *******
router.post('/remove-phase3-v1/06-are-there-any-trusts-involved-in-this-overseas-entity', function(request, response) {
  var trustInvolved = request.session.data['trust-involved']
  var roePrototypeScenario = request.session.data['roe-prototype-scenario']
if (trustInvolved === "yes"){
  response.redirect("/v8/07-youll-need-to-file-an-update-statement-using-the-paper-form")
} else if (roePrototypeScenario === "remove"){
  response.redirect('/remove-phase3-v1/08b-before-you-start')
} else {
  response.redirect('/v8/08-before-you-start')
}
})


// // || means 'or' - this is how you would check multiple items e.g. checkboxes (or both)
// } else if (roePrototypeScenario === "value-one" || roePrototypeScenario === "value-two"){

// // && means 'and' - this would only work if both checkboxes were ticked
// } else if (roePrototypeScenario === "value-one" && roePrototypeScenario === "value-two"){





// 14 ******* MAKE ANY CHANGES? FILTER *******



// router.get('/remove-phase3-v1/19-who-is-completing', function(req, res) {
//   if (req.session.data['make-changes'] === 'no') {
//     res.render('remove-phase3-v1/15b-has-the-overseas-entity-identified-any-registrable-beneficial-owners')
//   } else {
//     res.render('remove-phase3-v1/19-who-is-completing')
//   }
// })



// 18 ******* NO CHANGE: REVIEW THE INFORMATION FILTER *******



// 14 ******* MAKE ANY CHANGES? FILTER *******



router.post('/phase-3/update-v4/14-do-you-need-to-make-any-changes-to-this-overseas-entity', function(request, response) {

  console.log("PAGE 14 HIT")
  console.log("Value:", request.session.data['make-changes'])

  var makeChanges = request.session.data['make-changes']

  if (makeChanges == "yes"){
      response.redirect("/phase-3/update-v4/19-who-is-completing-this-update-1")
  } else {
      response.redirect("/phase-3/update-v4/15-has-the-overseas-entity-identified-any-registrable-beneficial-owners")
  }
})


router.post('/remove-phase3-v1/18-review-the-information-in-this-update-statement', function(request, response) {

  var nochangeChange = request.session.data['need-to-change']
  if (nochangeChange == "yes"){
      response.redirect("/remove-phase3-v1/xx-payment")
  } else {
      response.redirect("/remove-phase3-v1/14-do-you-need-to-make-any-changes-to-this-overseas-entity")
  }
})



// 19 ******* WHO IS COMPLETING THIS UPDATE? FILTER *******








// ceased filter - NEEDS UPDATING

router.get('/v8/submit-pay/check-your-answers', function(req, res) {
  if (req.session.data['bo-update-ceased'] === 'yes') {
    res.render('v8/statements-concept/xx-change-statements-generic')
  } else {
    res.render('v8/submit-pay/check-your-answers')
  }
})



// auth-filter.html - NEEDS UPDATING
router.post('/auth-filter', function(req, res) {
  res.redirect('authentication-code');
})







// 43-individuals-or-entities-involved-in-the-trust.html - NEEDS UPDATING

module.exports = function (router) {
  router.get( '43-individuals-or-entities-involved-in-the-trust', function ( req, res ) {
  	var trustTypes = req.session.data['trustTypes']
    res.render( '47-trusts-associated-with-the-overseas-entity', {
      trustTypes: trustTypes
    })
})
router.post('43-individuals-or-entities-involved-in-the-trust', function (req, res) {
  var trustTypes = req.session.data['trustTypes']

  switch (trustTypes) {
      case "historical":
        res.redirect('/44-tell-us-about-the-former-beneficial-owner');
        console.log('historical');
        break;
      case 'individual-trusts':
        res.redirect('/45-tell-us-about-the-individual');
        console.log('individual');
        break;
      case 'ole-trusts':
        res.redirect('/46-tell-us-about-the-legal-entity');
        console.log('ole');
        break;
  }
})

router.get( '/44-tell-us-about-the-former-beneficial-owner', function ( req, res ) {
  res.render( '44-tell-us-about-the-former-beneficial-owner')
  })
}




// Trust beneficial owner legal entity 

router.post('/phase-3/update-v4/beneficial-owner-details-option-check', function(request, response) {


  var trustTypes = request.session.data['trustTypes']

  if (trustTypes == "individual-trusts"){
      response.redirect("ben-owner-individual")
  } else if (trustTypes == "ole-trusts"){
      response.redirect("ben-owners-info")
  } else if (trustTypes == "confirmed"){
      response.redirect("49-legal-entities")
  }
})

// Adding an individual beneificial owner or legal entity beneficial owner to the trust 


router.post('/phase-3/update-v4/ben-owner-individual', function(request, response) {

  response.redirect("bo-detail-2");

})





router.post('/phase-3/update-v4/ben-owners-info', function(request, response) {

  response.redirect("beneficial-owner-details-option-check");

})


//40-individuals-or-entities-involved-in-the-trust


// XX-which-type-of-beneficiary-do-you-need-to-add

router.post('/XX-which-type-of-beneficiary-do-you-need-to-add', function(request, response) {

  var preRegBeneficiary = request.session.data['pre-reg-beneficiary']
  if (preRegBeneficiary == "Individual"){
      response.redirect("/phase-3/update-v4/relevant-period/42b-tell-us-about-the-individual-beneficiary")
  } if (preRegBeneficiary == "Legal entity"){
    response.redirect("/phase-3/update-v4/relevant-period/43b-tell-us-about-the-legal-entity-beneficiary")
  } else {
  response.redirect("/phase-3/update-v4/relevant-period/which-type-of-trustee-do-you-need-to-add")
  }
})


// ****** VALIDATION *****


// ******* 23 OE DETAILS VALIDATION ************
router.get('/v8/oe-details', function (req, res) {
  // Set URl
  res.render('v8/oe-details', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/oe-details', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['entity-email'] == '') {
    // No value so add error to array
    errors.push({
      text: 'Enter an email address',
      href: '#entity-email'
    })

    // Re-show page with error value as true so errors will show
    res.render('v8/oe-details', {
      errorEmail: true, 
      errorList: errors
    })
  } else {
    // User inputted value so move to next page
    res.redirect('/v8/beneficial-owner/bo-mo-review')
  }
})




// ******* BENEFICIAL OWNER individual validation *********************
router.get('/v8/trusts/individual', function (req, res) {
  // Set URl
  res.render('v8/trusts/individual', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/trusts/individual', function (req, res) {
  res.redirect('/v8/trusts/individual-2')
})


// ******* individual-2 validation ********************************
router.get('/v8/trusts/individual-2', function (req, res) {
  // Set URl
  res.render('v8/trusts/individual-2', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/trusts/individual-2', function (req, res) {
  res.redirect('/v8/trusts/legal-entity')
})


// ******* legal-entity validation ********************************
router.get('/v8/trusts/legal-entity', function (req, res) {
  // Set URl
  res.render('v8/trusts/legal-entity', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/trusts/legal-entity', function (req, res) {
  res.redirect('/v8/trusts/trust-involved-additions')
})




// ******* bo-individual validation ********************************
router.get('/v8/beneficial-owner/bo-individual', function (req, res) {
  // Set URl
  res.render('v8/beneficial-owner/bo-individual', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/beneficial-owner/bo-individual', function (req, res) {
  // Create variables
  var propertyError = false;
  var address1Error = false;
  var cityError = false;
  var countryError = false;
  var boCeasedError = false;
  var errors = [];

  // Check if user has filled out a value
  if (req.session.data['usual-residential-address-property-name-number'] === '') {
    // No value so add error to array
    propertyError = true;
    errors.push({
      text: 'Enter the property name or number',
      href: '#usual-residential-address-property-name-number'
    })
  }

  // Check if user has filled out a value
  if (req.session.data['usual-residential-address-line-1'] === '') {
    // No value so add error to array
    address1Error = true;
    errors.push({
      text: 'Enter address line 1',
      href: '#usual-residential-address-line-1'
    })
  }

  // Check if user has filled out a value
  if (req.session.data['usual-residential-address-city-town'] === '') {
    // No value so add error to array
    cityError = true;
    errors.push({
      text: 'Enter the city or town',
      href: '#usual-residential-address-city-town'
    })
  }

  // Check if user has filled out a value
  if (req.session.data['country'] === '') {
    // No value so add error to array
    countryError = true;
    errors.push({
      text: 'Enter the country',
      href: '#country'
    })
  }

  // Check if user has filled out a value
  if (typeof req.session.data['bo-ceased'] === 'undefined') {
    // No value so add error to array
    boCeasedError = true;
    errors.push({
      text: 'Select yes if they are still a registrable beneficial owner',
      href: '#bo-ceased'
    })
  }
    
  if (errors.length != 0) {
  // Re-show page with error value as true so errors will show
    res.render('v8/beneficial-owner/bo-individual', {
      errorBoCeased: boCeasedError,
      errorProperty: propertyError,
      errorAddress1: address1Error,
      errorCity: cityError,
      errorCountry: countryError,
      errorList: errors
    })
  } else {
    // User inputted value so move to next page
    res.redirect('/v8/beneficial-owner/mo')
  }
})






// ******* bo gov validation ********************************
router.get('/v8/beneficial-owner/bo-gov', function (req, res) {
  // Set URl
  res.render('v8/beneficial-owner/bo-gov', {
    currentUrl: req.originalUrl
  })
})
router.post('/v8/beneficial-owner/bo-gov', function (req, res) {
  // Create variables
  var boCeasedError = false;

   // Check if user has filled out a value
  if (req.session.data['bo-gov-ceased'] === '') {
    // No value so add error to array
    boCeasedError = true;
    errors.push({
      text: 'Select yes if they are still a registrable beneficial owner',
      href: '#bo-gov-ceased'
    })
  } else {
    // User inputted value so move to next page
    res.redirect('/v8/beneficial-owner/mo')
  }
})






// ******* mo-individual validation ********************************
router.get('/v8/beneficial-owner/mo', function (req, res) {
  // Set URl
  res.render('v8/beneficial-owner/mo', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/beneficial-owner/mo', function (req, res) {
  // Create variables
  var propertyError = false;
  var address1Error = false;
  var cityError = false;
  var countryError = false;
  var moCeasedError = false;
  var errors = [];

  // Check if user has filled out a value
  if (req.session.data['managing-officer-usual-residential-address-property-name-number'] === '') {
    // No value so add error to array
    propertyError = true;
    errors.push({
      text: 'Enter the property name or number',
      href: '#managing-officer-usual-residential-address-property-name-number'
    })
  }

  // Check if user has filled out a value
  if (req.session.data['managing-officer-usual-residential-address-line-1'] === '') {
    // No value so add error to array
    address1Error = true;
    errors.push({
      text: 'Enter address line 1',
      href: '#managing-officer-usual-residential-address-line-1'
    })
  }

  // Check if user has filled out a value
  if (req.session.data['managing-officer-usual-residential-address-city-town'] === '') {
    // No value so add error to array
    cityError = true;
    errors.push({
      text: 'Enter the city or town',
      href: '#managing-officer-usual-residential-address-city-town'
    })
  }

  // Check if user has filled out a value
  if (req.session.data['country'] === '') {
    // No value so add error to array
    countryError = true;
    errors.push({
      text: 'Enter the country',
      href: '#country'
    })
  }

  // Check if user has filled out a value
  if (typeof req.session.data['mo-ceased'] === 'undefined') {
    // No value so add error to array
   moCeasedError = true;
    errors.push({
      text: 'Select yes if they are still a managing officer',
      href: '#mo-ceased'
    })
  }
    
  if (errors.length != 0) {
  // Re-show page with error value as true so errors will show
    res.render('v8/beneficial-owner/mo', {
      errorMoCeased: moCeasedError,
      errorProperty: propertyError,
      errorAddress1: address1Error,
      errorCity: cityError,
      errorCountry: countryError,
      errorList: errors
    })
  } else {
    // User inputted value so move to next page
    res.redirect('/v8/beneficial-owner/involved-types')
  }
})






// ******* trust-details validation ********************************
router.get('/v8/trusts/trust-details', function (req, res) {
  // Set URl
  res.render('v8/trusts/trust-details', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/trusts/trust-details', function (req, res) {
  var trustNameError = false;
  var errors = [];

  if (req.session.data['trust-name'] === '') {
    trustNameError = true;
    errors.push({
      text: 'Enter the name of the trust',
      href: '#trust-name'
    })
  }
    
  if (errors.length != 0) {
    res.render('v8/trusts/trust-details', {
      errorTrustName: trustNameError,
      errorList: errors
    })
  } else {
    res.redirect('/v8/trusts/former-bo')}
})


// ******* delete-trust-warning validation ********************************
router.get('/v8/trusts/delete-trust-warning', function (req, res) {
  // Set URl
  res.render('v8/trusts/delete-trust-warning', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/trusts/delete-trust-warning', function (req, res) {
  // Make a variable and give it the value from 'x'
  var warningAnswer = req.session.data['delete-trust']

  // Check whether the variable matches a condition
  if (warningAnswer == "yes"){
    // Send user to next page
    res.redirect('/v8/trusts/add-trust-deleted')
  } else {
    // Send user to ineligible page
    res.redirect('/v8/trusts/trust-details')
  }

})


// ******* former-bo validation ********************************
router.get('/v8/trusts/former-bo', function (req, res) {
  // Set URl
  res.render('v8/trusts/former-bo', {
    currentUrl: req.originalUrl
  })
})

router.post('/v8/trusts/former-bo', function (req, res) {
  // Create empty array and set error variables to false
  var errors = []
  var dayHasError = false
  var monthHasError = false
  var yearHasError = false

  // Check if user has filled out a day
  if (req.session.data['bo-start-day'] === '') {
    // No value so add error to array
    dayHasError = true
    errors.push({
      text: 'The date must include a day',
      href: '#bo-start-day'
    })
  }

  // Check if user has filled out a month
  if (req.session.data['bo-start-month'] === '') {
    // No value so add error to array
    monthHasError = true
    errors.push({
      text: 'The date must include a month',
      href: '#bo-start-month'
    })
  }

  // Check if user has filled out a year
  if (req.session.data['bo-start-year'] === '') {
    // No value so add error to array
    yearHasError = true
    errors.push({
      text: 'The date must include a year',
      href: '#bo-start-year'
    })
  }

  // Check if ether filed not filled out
  if (errors.length != 0) {
    // Re-show page with error value as true so errors will show
    res.render('v8/trusts/former-bo', {
      errorBoStartDay: dayHasError,
      errorBoStartMonth: monthHasError,
      errorBoStartYear: yearHasError,
      errorList: errors
    })
  } else {
    // User inputted value so move to next page
    res.redirect('/v8/trusts/individual')
  }

})




router.post('/add-title-numbers', function (req, res) {

  const location = req.body.whereDoYouLive

  if (location === 'england') {
    res.redirect('/phase-3/update-v4/england-title-numbers-no-land')

  } else if (location === 'scotland') {
    res.redirect('/scotland-title-numbers')

  } else if (location === 'northern-ireland') {
    res.redirect('/phase-3/update-v4/ireland-no-land')

  } else if (location === 'abroad') {
    res.redirect('/phase-3/update-v4/24-youre-about-to-review-beneficial-owner-and-managing-officer-information')

  } else {
    res.redirect('/phase-3/update-v4/add-title-numbers')
  }

})


router.post('/add-title-numbers-1', function (req, res) {

  const location = req.body.whereDoYouLive

  if (location === 'england') {
    res.redirect('/phase-3/update-v4/england-title-numbers')

  } else if (location === 'scotland') {
    res.redirect('/scotland-title-numbers')

  } else if (location === 'northern-ireland') {
    res.redirect('/phase-3/update-v4/ireland-no-land')

  } else if (location === 'abroad') {
    res.redirect('/phase-3/update-v4/24-youre-about-to-review-beneficial-owner-and-managing-officer-information')

  } else {
    res.redirect('/phase-3/update-v4/add-title-numbers-1')
  }

})


router.post('/add-title-numbers-2', function (req, res) {

  const location = req.body.whereDoYouLive

  if (location === 'england') {
    res.redirect('/phase-3/update-v4/england-title-numbers')

  } else if (location === 'scotland') {
    res.redirect('/scotland-title-numbers')

  } else if (location === 'northern-ireland') {
    res.redirect('/phase-3/update-v4/ireland-folio-numbers')

  } else if (location === 'abroad') {
    res.redirect('/phase-3/update-v4/24-youre-about-to-review-beneficial-owner-and-managing-officer-information')

  } else {
    res.redirect('/phase-3/update-v4/add-title-numbers-2')
  }

})

router.post('/add-title-numbers-3', function (req, res) {

  const location = req.body.whereDoYouLive

  if (location === 'england') {
    res.redirect('/phase-3/update-v4/england-title-numbers')

  } else if (location === 'scotland') {
    res.redirect('/phase-3/update-v4/scotland-no-land')

  } else if (location === 'northern-ireland') {
    res.redirect('/phase-3/update-v4/ireland-folio-numbers')

  } else if (location === 'abroad') {
    res.redirect('/phase-3/update-v4/24-youre-about-to-review-beneficial-owner-and-managing-officer-information')

  } else {
    res.redirect('/phase-3/update-v4/add-title-numbers-3')
  }

})

router.post('/add-title-numbers-4', function (req, res) {

  const location = req.body.whereDoYouLive

  if (location === 'england') {
    res.redirect('/phase-3/update-v4/england-title-numbers-2')

  } else if (location === 'scotland') {
    res.redirect('/phase-3/update-v4/scotland-no-land')

  } else if (location === 'northern-ireland') {
    res.redirect('/phase-3/update-v4/ireland-folio-numbers')

  } else if (location === 'abroad') {
    res.redirect('/phase-3/update-v4/24-youre-about-to-review-beneficial-owner-and-managing-officer-information')

  } else {
    res.redirect('/phase-3/update-v4/add-title-numbers-4')
  }

})

router.post('/add-title-numbers-5', function (req, res) {

  const location = req.body.whereDoYouLive

  if (location === 'england') {
    res.redirect('/phase-3/update-v4/england-title-numbers-2')

  } else if (location === 'scotland') {
    res.redirect('/phase-3/update-v4/scotland-title-numbers')

  } else if (location === 'northern-ireland') {
    res.redirect('/phase-3/update-v4/ireland-folio-numbers')

  } else if (location === 'abroad') {
    res.redirect('/phase-3/update-v4/24-youre-about-to-review-beneficial-owner-and-managing-officer-information')

  } else {
    res.redirect('/phase-3/update-v4/add-title-numbers-5')
  }

})

router.post('/08-before-you-start', function (req, res) {

res.redirect('/phase-3/update-v4/09-what-is-the-overseas-entity-id')

})


router.post('/phase-3/update-v4/40-individuals-or-entities-involved-in-the-trust', function (req, res) {

  const trustTypes = req.body['trustTypes']

  if (trustTypes === 'former-beneficial-owner') {
    res.redirect('/phase-3/update-v4/41-tell-us-about-the-former-beneficial-owner')

  } else if (trustTypes === 'individual-trusts') {
    res.redirect('/phase-3/update-v4/42-tell-us-about-the-individual')

  } else if (trustTypes === 'ole-trusts') {
    res.redirect('/phase-3/update-v4/43-tell-us-about-the-legal-entity')

  } else if (trustTypes === 'confirmed') {
    res.redirect('/phase-3/update-v4/44-trusts-associated-with-the-overseas-entity')

  } else {
    res.redirect('back')
  }

})

router.post('/phase-3/update-v4/46-review-trust', function (req, res) {

  const answer = req.body['entity-required-info']

  if (answer === 'yes') {
    res.redirect('/phase-3/update-v4/42-tell-us-about-the-individual')
  } else if (answer === 'no') {
    res.redirect('/phase-3/update-v4/partial-explanation')
  } else {
    res.redirect('/phase-3/update-v4/46-review-trust')
  }

})


router.post('/phase-3/update-v4/trust-statement', function (req, res) {

  const confirmed = req.session.data['confirmInformationRequired']

  console.log('Checkbox value:', confirmed)

  if (confirmed === 'yes') {
    res.redirect('/phase-3/update-v4/44-trusts-associated-with-the-overseas-entity')
  } else {
    res.redirect('/phase-3/update-v4/trust-statement')
  }

})

module.exports=router;
