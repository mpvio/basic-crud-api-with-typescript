import { Router } from "express";
import { ItemController } from "../controllers/itemController";

const router = Router();

// get all items
router.get("/items", ItemController.getAllItems);

// get item by id
router.get("/items/:id", ItemController.getItemById);

// create item
router.post("/items", ItemController.createItem);

// update item
router.put("/items/:id", ItemController.updateItem);

// delete item
router.delete("/items/:id", ItemController.deleteItem);

export default router;