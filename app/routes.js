// 
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
// 

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()



// Add your routes here - need to add from 

// router.use('/', require('./routes/v1-routes.js'))
// router.use('/', require('./routes/v2-routes.js'))
// router.use('/', require('./routes/v3-routes.js'))
// router.use('/', require('./routes/v4-routes.js'))
// router.use('/', require('./routes/v5-routes.js'))
// router.use('/', require('./routes/v6-routes.js'))
// router.use('/', require('./routes/v7-routes.js'))
// router.use('/', require('./routes/v8-routes.js'))
// router.use('/', require('./routes/remove-v1.js'))
// router.use('/', require('./routes/remove-v2.js'))
// router.use('/', require('./routes/remove-v3.js'))
// router.use('/', require('./routes/remove-v4.js'))
// router.use('/', require('./routes/remove-v5.js'))
// router.use('/', require('./routes/remove-v6.js'))
router.use('/', require('./routes/v15-routes.js'))

router.use('/', require('./routes/remove-phase3-v1.js'))

//router.use('/', require('./routes/Manage-phase3-v2.js'))


router.use('/', require('./routes/phase3-update-v3.js'))

router.use('/', require('./routes/phase3-update-v4.js'))

module.exports = router



// const express = require('express')
// const router = express.Router()

// // Add your routes here - above the module.exports line

// // Import V2 routes
// router.use('/v2/', (req, res, next) => {
//   return require(`./views/v2/_routes`)(req, res, next);
// })

// // Import V1 routes
// router.use('/v1/', (req, res, next) => {
//   return require(`./views/v1/_routes`)(req, res, next);
// })

// // SET GLOBAL PREVIOUS PAGE
// router.use('/', (req, res, next) => {
//   req.session.data.gPreviousLocation = req.get('Referrer');
//   req.session.data.gCurrentLocation = req.originalUrl;
//   console.log('gPreviousLocation was : ' + req.session.data.gPreviousLocation);
//   console.log('gCurrentLocation is   : ' + req.session.data.gCurrentLocation);
//   next();
// });

// // GET SPRINT NAME - useful for relative templates
// router.use('/', (req, res, next) => {
//     res.locals.currentURL = req.originalUrl; //current screen
//     res.locals.prevURL = req.get('Referrer'); // previous screen
//     console.log('previous page is: ' + res.locals.prevURL + " and current page is " + req.url + " " + res.locals.currentURL );
//     next();
//   });

// module.exports = router

// Show session data and URLs in the terminal  
router.use((req, res, next) => {  
  const log = {  
    method: req.method,  
    url: req.originalUrl,  
    data: req.session.data  
  }  
  console.log(JSON.stringify(log, null, 2))  
  next()  
}) 


router.post('/select-prototype', function (req, res) {

  const prototype = req.body.PrototypeChoice

  if (prototype === 'original') {
    res.redirect('/index-2')
  }

  else if (prototype === 'Phase3') {
    res.redirect('/phase-3-index')
  }

  else {
    res.redirect('/')
  }

})