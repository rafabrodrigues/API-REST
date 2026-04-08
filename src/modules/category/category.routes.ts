import { Router } from "express";

import categoryController from "./category.controller.js";

const categoryRoutes = Router();

categoryRoutes.get("/", categoryController.find);
categoryRoutes.post("/", categoryController.create);
(categoryRoutes.put("/:id"), categoryController.update);

export default categoryRoutes;
