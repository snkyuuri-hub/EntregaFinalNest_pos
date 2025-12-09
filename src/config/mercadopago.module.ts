import { Module } from '@nestjs/common';
import { MercadoPagoConfig } from 'mercadopago';

const mercadoPagoProvider = {
  provide: 'MERCADO_PAGO_CLIENT',
  useFactory: () => {
    const token = process.env.MERCADO_PAGO_TOKEN;
    if (!token) {
      throw new Error('MERCADO_PAGO_TOKEN não definido no .env');
    }
    return new MercadoPagoConfig({ accessToken: token });
  },
};

@Module({
  providers: [mercadoPagoProvider],
  exports: ['MERCADO_PAGO_CLIENT'],
})
export class MercadoPagoModule {}