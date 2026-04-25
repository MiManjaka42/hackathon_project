import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users/users.module';
import { DishesModule } from './modules/dishes/dishes.module';
import { PreferencesModule } from './modules/preferences/preferences.module';
import { RecommendationModule } from './modules/recommendation/recommendation.module';
import { User } from './modules/users/user.entity';
import { Dish } from './modules/dishes/dish.entity';
import { Preference } from './modules/preferences/preference.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      entities: [User, Dish, Preference],
      synchronize: true, // Dev only — use migrations in production
    }),
    UsersModule,
    DishesModule,
    PreferencesModule,
    RecommendationModule,
  ],
})
export class AppModule {}
