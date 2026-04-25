import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Preference } from './preference.entity';
import { CreatePreferenceDto } from './dto/create-preference.dto';

@Injectable()
export class PreferencesService {
  constructor(
    @InjectRepository(Preference)
    private readonly prefRepo: Repository<Preference>,
  ) {}

  async create(dto: CreatePreferenceDto): Promise<Preference> {
    const pref = this.prefRepo.create(dto);
    return this.prefRepo.save(pref);
  }

  async findByUser(userId: string): Promise<Preference[]> {
    return this.prefRepo.find({
      where: { userId },
      relations: ['dish'],
      order: { createdAt: 'DESC' },
    });
  }

  async getRecentByUser(userId: string, days: number): Promise<Preference[]> {
    const since = new Date();
    since.setDate(since.getDate() - days);

    return this.prefRepo
      .createQueryBuilder('pref')
      .leftJoinAndSelect('pref.dish', 'dish')
      .where('pref.userId = :userId', { userId })
      .andWhere('pref.createdAt >= :since', { since: since.toISOString() })
      .orderBy('pref.createdAt', 'DESC')
      .getMany();
  }
}
