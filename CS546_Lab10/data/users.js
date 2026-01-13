//import mongo collections, bcrypt and implement the following data functions
import {users} from '../config/mongoCollections.js';
import bcrypt from 'bcrypt';
const saltRounds = 16;
import helperFunctions from '../helpers.js';

export const register = async (
  firstName,
  lastName,
  userId,
  password,
  favoriteQuote,
  themePreference,
  role
) => {

  //Check if all fields are supplied
  if(!firstName) throw new Error("First Name Must Be Supplied!");
  if(!lastName) throw new Error("Last Name Must Be Supplied!");
  if(!userId) throw new Error("User Id Must Be Supplied!");
  if(!password) throw new Error("Password Must Be Supplied!");
  if(!favoriteQuote) throw new Error("Favorite Quote Must Be Supplied!");
  if(!themePreference) throw new Error("Theme Preference Must Be Supplied!");
  if(!role) throw new Error("Role Must Be Supplied!");

  //First & Last Name Check
  firstName = helperFunctions.checkName(firstName);
  lastName = helperFunctions.checkName(lastName);

  //User Id check
  userId = helperFunctions.checkId(userId).toLowerCase();
  const userCollection = await users();
  const user = await userCollection.findOne({userId: userId});
  if(user) throw new Error("User Already Exists with Given User Id!");

  //Password Check
  password = helperFunctions.checkPassword(password);

  //Favorite Quote Check
  favoriteQuote = helperFunctions.checkQuote(favoriteQuote);

  //Theme Preference Check
  themePreference = helperFunctions.checkTheme(themePreference);

  //Role Check
  role = helperFunctions.checkRole(role);

  //Signup Date
  const signupDate = helperFunctions.formatDate();
  //Hash Password
  const hash = await bcrypt.hash(password, saltRounds);

  //Add to Database
  const newUser = {
    firstName: firstName,
    lastName: lastName,
    userId: userId,
    password: hash,
    favoriteQuote: favoriteQuote,
    themePreference: themePreference,
    role: role,
    signupDate: signupDate,
    lastLogin: null
  };
  
  try{
    await userCollection.insertOne(newUser);
    return {registrationCompleted: true};
  } catch (e) {
    console.log(e);
  };

};

export const login = async (userId, password) => {

  //Check if fields are supplied
  if(!userId) throw new Error("User Id Must Be Supplied!");
  if(!password) throw new Error("Password Must Be Supplied!");

  //User Id Check
  userId = helperFunctions.checkId(userId).toLowerCase();

  //Password Check
  password = helperFunctions.checkPassword(password);

  //Query
  const userCollection = await users();
  const user = await userCollection.findOne({userId: userId});
  if(!user) throw new Error("Either the userId or password is invalid");

  //Password Verification
  let passwordsMatch = false;
  try{
    passwordsMatch = await bcrypt.compare(password, user.password);
  } catch(e){}

  if(!passwordsMatch) throw new Error("Either the userId or password is invalid");

  const lastLogin = helperFunctions.formatDate() + " " + helperFunctions.formatTime();
  await userCollection.updateOne({userId: userId}, {$set: {lastLogin: lastLogin}});
  return (await userCollection.find({userId: userId}, {projection: {password: 0}}).toArray())[0];

};
