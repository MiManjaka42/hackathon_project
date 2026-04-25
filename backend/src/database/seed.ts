import { DataSource } from 'typeorm';
import { Dish, MealCategory, PriceRange, PrepTime } from '../modules/dishes/dish.entity';
import { User, BudgetLevel } from '../modules/users/user.entity';
import { Preference } from '../modules/preferences/preference.entity';
const seedDishes: Partial<Dish>[] = [
  // === Sakafo Malagasy — Lunch / Dinner ===
  {
    name: 'Ravitoto',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.SLOW,
    tags: ['traditionnel', 'porc', 'réconfort', 'copieux'],
    description: '',
  },
  {
    name: 'Henomby sy anana',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['traditionnel', 'bœuf', 'légumes verts', 'réconfort'],
    description: '',
  },
  {
    name: "Hen'omby ritra",
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.SLOW,
    tags: ['bœuf', 'sec', 'savoureux', 'traditionnel'],
    description: '',
  },
  {
    name: 'Akoho sy voanio',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.MEDIUM,
    tags: ['poulet', 'noix de coco', 'savoureux', 'aromatique'],
    description: '',
  },
  {
    name: 'Tsaramaso sy hena-kisoa',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['haricots', 'porc', 'copieux', 'réconfort'],
    description: '',
  },
  {
    name: 'Voanjobory sy hena-kisoa',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['pois bambara', 'porc', 'traditionnel', 'terreux'],
    description: '',
  },
  {
    name: 'Trondro gasy',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.MEDIUM,
    tags: ['poisson', 'tomate', 'savoureux', 'côtier'],
    description: '',
  },
  {
    name: 'Kitoza',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.MEDIUM,
    tags: ['bœuf', 'fumé', 'grillé', 'savoureux'],
    description: '',
  },
  {
    name: 'Henakisoa',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['porc', 'gingembre', 'savoureux', 'aromatique'],
    description: '',
  },
  {
    name: 'Lasopy ',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['soupe', 'légumes', 'léger', 'sain'],
    description: '',
  },

  {
    name: "Anana sy voanjo",
    category: MealCategory.BREAKFAST,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['riz', 'légumes verts', 'léger', 'sain'],
    description: '',
  },
];

async function seed() {
  const dataSource = new DataSource({
    type: 'better-sqlite3',
    database: 'db.sqlite',
    entities: [User, Dish, Preference],
    synchronize: true,
  });

  await dataSource.initialize();
  console.log('🌱 Database connected for seeding...');

  const dishRepo = dataSource.getRepository(Dish);
  const userRepo = dataSource.getRepository(User);

  // Clear existing data
  await dataSource.getRepository(Preference).clear();
  await dishRepo.clear();
  await userRepo.clear();

  // Seed dishes
  const dishes = dishRepo.create(seedDishes);
  await dishRepo.save(dishes);
  console.log(`✅ Seeded ${dishes.length} dishes`);

  // Seed a demo user
  const demoUser = userRepo.create({
    name: 'Demo User',
    budget: BudgetLevel.MEDIUM,
  });
  await userRepo.save(demoUser);
  console.log(`✅ Created demo user: ${demoUser.name} (id: ${demoUser.id})`);

  await dataSource.destroy();
  console.log('🌱 Seeding complete!');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
