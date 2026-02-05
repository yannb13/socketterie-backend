import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { AuthModule } from './auth/auth.module';
import { ExportsModule } from './exports/exports.module';
import { StripeModule } from './stripe/stripe.module';

@Module({
  imports: [ProductsModule, OrdersModule, AuthModule, ExportsModule, StripeModule],
  providers: [AppService],
})
export class AppModule {}
