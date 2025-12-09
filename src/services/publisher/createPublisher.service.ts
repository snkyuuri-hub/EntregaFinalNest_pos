import { Injectable } from '@nestjs/common';
import PublisherValidPayloadInterface from '../../model/publishers/interface/publisher-valid-payload.interface';
import PublisherModelInterface from '../../model/publishers/interface/publisher-model.interface';
import { PublisherRepository } from '../../model/publishers/publisher.repository';

@Injectable()
export class CreatePublisherService {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  validPayload(body: PublisherValidPayloadInterface): boolean {
    return !!(body.name && body.country);
  }

  async create(
    publisher: Partial<PublisherModelInterface>
  ): Promise<PublisherModelInterface | null> {
    try {
      if (!this.validPayload(publisher as PublisherValidPayloadInterface)) {
        throw new Error('Payload inválido: nome e país são obrigatórios');
      }

      const newPublisher = await this.publisherRepository.create({
        name: publisher.name!,
        country: publisher.country!,
        reference: publisher.reference ?? Date.now().toString(),
      });

      return newPublisher;
    } catch (error) {
      console.error('Erro ao criar publisher:', error);
      return null;
    }
  }
}