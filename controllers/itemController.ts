import {Request, Response} from 'express';
import { ItemService } from '../services/itemService';

export class ItemController {
    static async getAllItems(req: Request, res: Response): Promise<void> {
        try {
            const items = await ItemService.getAllItems();
            res.status(200).json(items);
        } catch (error) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    static async getItemById(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);
            const item = await ItemService.getItemById(id);
            if (item) {
                res.status(200).json(item);
            } else {
                res.status(404).json({ message: 'Item not found' });
            }
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    static async createItem(req: Request, res: Response): Promise<void> {
        try {
            const newItem = req.body;
            const createdItem = await ItemService.createItem(newItem);
            res.status(201).json(createdItem);
        } catch (error) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    static async updateItem(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);
            const updatedItem = req.body;
            const item = await ItemService.updateItem(id, updatedItem);
            if (item) {
                res.status(200).json(item);
            } else {
                res.status(404).json({ message: 'Item not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    static async deleteItem(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);
            const success = await ItemService.deleteItem(id);
            if (success) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Item not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}