import { Item, CreateItemDTO, UpdateItemDTO } from "../types/item";

// in memory database
const items: Map<number, Item> = new Map();
let currentId = 1;

export class ItemModel {
    static async findAll(): Promise<Item[]> {
        return Array.from(items.values());
    }

    static async findById(id: number): Promise<Item | null> {
        return items.get(id) || null;
    }

    static async create(newItem: CreateItemDTO): Promise<Item> {
        const id = currentId++;
        const item: Item = { id, ...newItem };
        items.set(id, item);
        return item;
    }

    static async update(id: number, updatedItem: UpdateItemDTO): Promise<Item | null> {
        const existingItem = await this.findById(id);
        if (!existingItem) {
            return null;
        }

        const item: Item = { ...existingItem, ...updatedItem };
        items.set(id, item);
        return item;
    }

    static async delete(id: number): Promise<boolean> {
        return items.delete(id);
    }
}