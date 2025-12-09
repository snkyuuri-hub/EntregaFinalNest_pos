import { Injectable } from '@nestjs/common';
import PublisherValidPayloadInterface from '../../model/publishers/interface/publisher-valid-payload.interface';
import { PublisherRepository } from '../publishers/publisher.repository';
import PublisherModelInterface from '../../model/publishers/interface/publisher-model.interface';

@Injectable()
export class CreatePublisherService {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  validPayload(payload: PublisherValidPayloadInterface): boolean {
    return !!payload.name && !!payload.country;
  }

  async create(payload: PublisherValidPayloadInterface): Promise<PublisherModelInterface> {
    return await this.publisherRepository.create(payload);
  }
}