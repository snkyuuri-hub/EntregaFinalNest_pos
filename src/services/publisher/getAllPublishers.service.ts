import { Injectable } from '@nestjs/common';
import { PublisherRepository } from '../../model/publishers/publisher.repository';
import PublisherModelInterface from '../../model/publishers/interface/publisher-model.interface';

@Injectable()
export class GetAllPublisherService {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  async execute(): Promise<PublisherModelInterface[]> {
    try {
      const publishers = await this.publisherRepository.findAll();
      return publishers;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}