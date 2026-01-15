import { Controller, Post, Body } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionDto } from './dto/Transaction.dto';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post('purchase')
  create(@Body() transactionDto: TransactionDto) {
    const purchases: any[] = transactionDto.purchases
    return this.transactionsService.CreatePurchaseTransaction(purchases);
  }


}
