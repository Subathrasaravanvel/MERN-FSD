
const express = require("express");
const {
    create,
    myRequests,
    allRequests,
    getOne,
    update,
    cancel,
    decide
} = require("../controller/requestController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", authorize("USER"), create);
router.get("/my", authorize("USER"), myRequests);
router.get("/", authorize("ADMIN"), allRequests);
router.patch("/:id/status", authorize("ADMIN"), decide);
router.get("/:id", getOne);
router.patch("/:id/cancel", authorize("USER"), cancel);
router.patch("/:id", authorize("USER"), update);

module.exports = router;
