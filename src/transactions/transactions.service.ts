import { Injectable, BadRequestException } from '@nestjs/common';
import { TransactionDto } from './dto/Transaction.dto';
import { Item } from './Item.model';

import fs from 'fs/promises';

@Injectable()
export class TransactionsService {
  private budget: number;

  async onModuleInit() {
    await this.loadBudget();
  }

  private async loadBudget(): Promise<void> {
    try {
      const currentBudget = await fs.readFile('budget.txt', 'utf-8');
      this.budget = parseFloat(currentBudget);
    } catch (error) {
      console.log(error);
      await fs.writeFile('budget.txt', '0', 'utf-8');
    }
  }

    async updateBudget(newBudget: number): Promise<void> {
      this.budget = newBudget;
      await fs.writeFile('budget.txt', newBudget.toString(), 'utf-8');
    }

    getBudget(): number {
      return this.budget;
    }

    async CreatePurchaseTransaction(items: TransactionDto[]): Promise<{ results: Array<any> }> {
      const totalCost = items.reduce((sum, item) => {
      const itemCost = (item as any).quantity * (item as any).pricePerUnit;
      return sum + itemCost;
      }, 0);
      
      if (totalCost > this.budget) {
      throw new BadRequestException('Insufficient budget for this purchase');
      }
      
      const results: Array<any> = [];

      for (const newItem of items) {
      const itemData = newItem as any;
      const existingItem = await Item.findByPk(itemData.id);
      
      const spent = itemData.quantity * itemData.pricePerUnit;
      
      if (existingItem) {
        existingItem.quantity += itemData.quantity;
        existingItem.pricePerUnit = itemData.pricePerUnit
        await existingItem.save();
        results.push({
        id: itemData.id,
        newQuantity: existingItem.quantity,
        spent
        });
      } else {
        const newItemRecord = await Item.create({
        id: itemData.id,
        name: itemData.name,
        type: itemData.type,
        quantity: itemData.quantity,
        pricePerUnit: itemData.pricePerUnit,
        hasImage: false
        });
        results.push({
        id: newItemRecord.id,
        newQuantity: newItemRecord.quantity,
        spent
        });
      }
      }
      
      await this.updateBudget(this.budget - totalCost);
      
      return { results };
    }
    }
