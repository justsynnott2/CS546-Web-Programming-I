// Set-Up Routes
import {Router} from 'express';
const router = Router();
import path, {dirname} from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const staticPath = path.join(__dirname, '..', 'static', 'webpage.html');

router
  .route('/')
  .get(async (req, res) => {
    //code here for GET to show static HTML flie
    res.sendFile(staticPath);
  });

export default router;
