const router = require("express").Router();
const auth = require("../middlewares/auth");
const tokenCtrl = require("../controllers/token.controller");

router.post("/generate-token", tokenCtrl.generateToken);
router.post("/next-token", auth, tokenCtrl.nextToken);
router.post("/serve", auth, tokenCtrl.serveToken);
router.post("/skip", auth, tokenCtrl.skipToken);

module.exports = router;
