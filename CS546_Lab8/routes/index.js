import charactersRoutes from './characters.js';
import {static as staticDir} from 'express';
const constructorMethod = (app) => {
  app.use('/', charactersRoutes);
  app.use('/public', staticDir('public'));

  app.use(/(.*)/, (req, res) => {
    res.status(404).json({error: 'Route Not Found'});
  });
};

export default constructorMethod;