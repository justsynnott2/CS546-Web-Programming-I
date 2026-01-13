//import express, express router as shown in lecture code
import {Router} from 'express';
const router = Router();
import helperFunctions from '../helpers.js';
import { title } from 'process';
import { error } from 'console';
import {register, login} from '../data/users.js';

router.route('/').get(async (req, res) => {
  //code here for GET
  return res.render('home', {
    title: 'Login System',
    loggedin: !!req.session.user,
    user: req.session.user?.role === 'user',
    themePreference: req.session.user?.themePreference || { backgroundColor: "#ffffff", fontColor: "#000000" }
  });
});

router
  .route('/register')
  .get(async (req, res) => {
    //code here for GET
    if(!req.session.user){
      return res.render('register', {
      title: 'Register',
      });
    }
  })
  .post(async (req, res) => {
    //code here for POST
    if(!req.body.firstName ||
      !req.body.lastName ||
      !req.body.userId ||
      !req.body.password ||
      !req.body.confirmPassword ||
      !req.body.favoriteQuote ||
      !req.body.backgroundColor ||
      !req.body.fontColor ||
      !req.body.role)
        return res.status(400).render('register', {
          error: "All fields must be supplied!"
        });
    
    try{
      req.body.firstName = helperFunctions.checkName(req.body.firstName);
      req.body.lastName = helperFunctions.checkName(req.body.lastName);
      req.body.userId = helperFunctions.checkId(req.body.userId).toLowerCase();
      req.body.password = helperFunctions.checkPassword(req.body.password);
      if(req.body.password !== req.body.confirmPassword) throw new Error("Confirm Pasword must Match Password!");
      req.body.backgroundColor = req.body.backgroundColor.trim();
      req.body.fontColor = req.body.fontColor.trim();
      if(!/^#[0-9A-Fa-f]{6}$/.test(req.body.backgroundColor)) throw new Error("Background Color Must be a Valid Hex Color Code!");
      if(!/^#[0-9A-Fa-f]{6}$/.test(req.body.fontColor)) throw new Error("Font Color Must be a Valid Hex Color Code!");
      req.body.role = helperFunctions.checkRole(req.body.role);
    } catch (e){
      return res.status(400).render('register', {
        error: e.message
      });
    };

    try{
      const themePreference = {backgroundColor: req.body.backgroundColor, fontColor: req.body.fontColor};
      const result = await register(req.body.firstName, req.body.lastName, req.body.userId, req.body.password, req.body.favoriteQuote, themePreference, req.body.role);

      if(Object.hasOwn(result, 'registrationCompleted') && result.registrationCompleted === true){
        return res.redirect('login');
      }
      else return res.status(500).render('register', { 
        title: 'Register',
        error: 'Internal Server Error'
      });

    } catch (e){
      return res.status(400).render('register', {
        title: 'Register',
        error: e.message
      });
    };

  });

router
  .route('/login')
  .get(async (req, res) => {
    //code here for GET
    if(!req.session.user){
      return res.render('login', {
      title: 'Login',
      });
    }
  })
  .post(async (req, res) => {
    //code here for POST
    if(!req.body.userId || !req.body.password)
      return res.status(400).render('login', {
        error: "User Id and Password Must Both Be Supplied!"
    });

    try{
      req.body.userId = helperFunctions.checkId(req.body.userId).toLowerCase();
      req.body.password = helperFunctions.checkPassword(req.body.password);
    } catch (e) {
      return res.status(400).render('login', {
        error: e.message
      });
    };

    try{
      const user = await login(req.body.userId, req.body.password);
      if(user){
        req.session.user = {
          firstName: user.firstName,
          lastName: user.lastName,
          userId: user.userId,
          favoriteQuote: user.favoriteQuote,
          themePreference: {
            backgroundColor: user.themePreference.backgroundColor,
            fontColor: user.themePreference.fontColor
          },
          role: user.role,
          signupDate: user.signupDate,
          lastLogin: user.lastLogin
        };

        if(user.role === "superuser")
          return res.redirect('superuser');
        else return res.redirect('user');
      }
    } catch (e) {
      return res.render('login', {
        error: "Provided User Id and Password were not Valid!"
      });
    }

  });

router.route('/user').get(async (req, res) => {
  //code here for GET
  return res.render('user', {
    title: "User",
    firstName: req.session.user.firstName,
    lastName: req.session.user.lastName,
    currentTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    currentDate: new Date().toLocaleDateString('en-US'),
    role: req.session.user.role,
    signupDate: req.session.user.signupDate,
    lastLogin: req.session.user.lastLogin,
    favoriteQuote: req.session.user.favoriteQuote,
    themePreference: req.session.user.themePreference,
    signupDate: req.session.user.signupDate,
    superUser: req.session.user.role === 'superuser'
  });
});

router.route('/superuser').get(async (req, res) => {
  //code here for GET
  return res.render('superuser', {
    title: "Super User",
    firstName: req.session.user.firstName,
    lastName: req.session.user.lastName,
    currentTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    currentDate: new Date().toLocaleDateString('en-US'),
    role: req.session.user.role,
    signupDate: req.session.user.signupDate,
    lastLogin: req.session.user.lastLogin,
    favoriteQuote: req.session.user.favoriteQuote,
    themePreference: req.session.user.themePreference,
    signupDate: req.session.user.signupDate
  });
});

router.route('/signout').get(async (req, res) => {
  //code here for GET
  req.session.destroy(() => {
    res.render('signout', {
      title: "Signed Out",
      themePreference: { backgroundColor: "#ffffff", fontColor: "#000000" }
    });
  });
});

export default router;