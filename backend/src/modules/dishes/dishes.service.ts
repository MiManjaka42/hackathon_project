import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dish } from './dish.entity';
import { CreateDishDto } from './dto/create-dish.dto';

@Injectable()
export class DishesService {
  constructor(
    @InjectRepository(Dish)
    private readonly dishRepo: Repository<Dish>,
  ) {}

  async create(dto: CreateDishDto): Promise<Dish> {
    const dish = this.dishRepo.create(dto);
    return this.dishRepo.save(dish);
  }

  async findAll(): Promise<Dish[]> {
    return this.dishRepo.find();
  }

  async findOne(id: string): Promise<Dish> {
    const dish = await this.dishRepo.findOne({ where: { id } });
    if (!dish) {
      throw new NotFoundException(`Dish with id "${id}" not found`);
    }
    return dish;
  }

  async createMany(dishes: CreateDishDto[]): Promise<Dish[]> {
    const entities = this.dishRepo.create(dishes);
    return this.dishRepo.save(entities);
  }
}
