import express from "express";
import {
  deleteUser,
  getAllUser,
  getUSerByID,
  loginUser,
  signupUser,
  updateUser,
} from "../controllers/userController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { refreshAccessToken } from "../controllers/userController.js";
import { logoutUser } from "../controllers/userController.js";
import { allowRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// POST request for user signup
// router.post("/signup", signupUser);
// router.get("/", getAllUser);
// router.get("/:id", verifyToken, getUSerByID);
// router.patch("/:id", verifyToken, updateUser);
// router.delete("/:id", verifyToken, deleteUser);
// router.post("/logout", verifyToken, logoutUser);
// router.post("/refresh-token", refreshAccessToken);

router.post("/signup", signupUser);
router.post("/login", loginUser);

router.get("/", verifyToken, allowRoles("Admin"), getAllUser);

router.get("/:id", verifyToken, allowRoles("Admin", "User"), getUSerByID);

router.patch("/:id", verifyToken, allowRoles("Admin", "User"), updateUser);

router.delete("/:id", verifyToken, allowRoles("Admin"), deleteUser);

router.post("/logout", verifyToken, allowRoles("Admin", "User"), logoutUser);

router.post("/refresh-token", refreshAccessToken);

export default router;
