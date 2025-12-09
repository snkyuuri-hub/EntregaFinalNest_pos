import { Module } from '@nestjs/common';

import { DatabaseModule } from './database/database.module';
import { MercadoPagoModule } from './mercadopago/mercadopago.module';


import { BookModule } from './book/book.module';
import { PublisherModule } from './publisher/publisher.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    DatabaseModule,       
    MercadoPagoModule,    
    BookModule,          
    PublisherModule,      
    UserModule,          
  ],
  controllers: [],        
  providers: [],          
})
export class AppModule {}