
const express = require("express");
const {
    allUsers,
    oneUser,
    userRequests,
    deleteUser
} = require("../controller/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, authorize("ADMIN"));

router.get("/", allUsers);
router.get("/:id/requests", userRequests);
router.get("/:id", oneUser);
router.delete("/:id", deleteUser);

module.exports = router;
