import { Item, CreateItemDTO, UpdateItemDTO } from "../types/item";
import { ItemModel } from "../models/itemModel";

export class ItemService {
    static async getAllItems(): Promise<Item[]> {
        return ItemModel.findAll();
    }

    static async getItemById(id: number): Promise<Item | null> {
        return ItemModel.findById(id);
    }

    static async createItem(newItem: CreateItemDTO): Promise<Item> {
        return ItemModel.create(newItem);
    }

    static async updateItem(id: number, updatedItem: UpdateItemDTO): Promise<Item | null> {
        return ItemModel.update(id, updatedItem);
    }

    static async deleteItem(id: number): Promise<boolean> {
        return ItemModel.delete(id);
    }
}