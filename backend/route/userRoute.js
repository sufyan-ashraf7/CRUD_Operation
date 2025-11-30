import express from "express";
import{createNewUser,getAllUser,createNewProduct, createAllGun,updateProduct,deleted,getSingleGun} from"../controller/user.js";

const router = express.Router();
router.post("/",createNewUser);
router.get("/hello",getAllUser);
router.post("/gun",createNewProduct);
router.get("/gun",createAllGun);
router.put("/gun/:id",updateProduct);
router.delete("/delete/:id", deleted);
router.get("/gun/:id", getSingleGun);

export default router;