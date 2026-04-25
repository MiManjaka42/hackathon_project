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
    tags: ['traditional', 'pork', 'comfort', 'hearty'],
    description: 'Ravina mangahazo voatoto niaraka tamin-kisoa — sakafo mahazatra sy matsiro.',
  },
  {
    name: 'Romazava',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['traditional', 'beef', 'greens', 'comfort'],
    description: 'Laoka nasionaly — hena-omby sy anana maro karazana.',
  },
  {
    name: "Hen'omby ritra",
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.SLOW,
    tags: ['beef', 'dry', 'savory', 'traditional'],
    description: 'Hena-omby ritra maina sy mamy — mahafinaritra tokoa.',
  },
  {
    name: 'Akoho sy voanio',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.MEDIUM,
    tags: ['chicken', 'coconut', 'savory', 'aromatic'],
    description: 'Akoho nandrahoina tamin-dronono voanio sy sakamalaho.',
  },
  {
    name: 'Tsaramaso sy hena-kisoa',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['beans', 'pork', 'hearty', 'comfort'],
    description: 'Tsaramaso fotsy niaraka tamin-kisoa — mahavoky sy matsiro.',
  },
  {
    name: 'Voanjobory sy hena-kisoa',
    category: MealCategory.LUNCH,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['bambara', 'pork', 'traditional', 'earthy'],
    description: 'Voanjobory nandrahoina tamin-kisoa — laoka nentim-paharazana.',
  },
  {
    name: 'Trondro gasy',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.MEDIUM,
    tags: ['fish', 'tomato', 'savory', 'coastal'],
    description: "Trondro nandrahoina tamin-boatabia sy tongolo — tsara ho an'ny hariva.",
  },
  {
    name: 'Kitoza',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.MODERATE,
    prepTime: PrepTime.MEDIUM,
    tags: ['beef', 'smoked', 'grilled', 'savory'],
    description: 'Hena-omby nafaoka sy naendasina — laoka malaza eto Madagasikara.',
  },
  {
    name: 'Hena-kisoa sy sakamalaho',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['pork', 'ginger', 'savory', 'aromatic'],
    description: 'Hena-kisoa nandrahoina tamin-tsakamalaho — tsara fofona.',
  },
  {
    name: 'Lasopy malagasy',
    category: MealCategory.DINNER,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['soup', 'vegetables', 'light', 'healthy'],
    description: 'Lasopy mafana misy legioma sy hena — mahasalama sy mahavoky.',
  },

  // === Sakafo Malagasy — Breakfast ===
  {
    name: "Vary amin'anana",
    category: MealCategory.BREAKFAST,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['rice', 'greens', 'light', 'healthy'],
    description: 'Vary lena misy anana — sakafo maraina mahazatra ny Malagasy.',
  },
  {
    name: 'Mofo gasy',
    category: MealCategory.BREAKFAST,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['rice', 'sweet', 'snack', 'traditional'],
    description: 'Mofo vita tamin-dafarinina vary — mamy sy maivana.',
  },
  {
    name: 'Mofo baolina',
    category: MealCategory.BREAKFAST,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['fried', 'sweet', 'snack', 'street-food'],
    description: "Mofo boribory nendasina — tena ankafizin'ny ankizy.",
  },
  {
    name: 'Ramanonaka',
    category: MealCategory.BREAKFAST,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['rice', 'crispy', 'traditional', 'comfort'],
    description: 'Vary naendasina tamin-tavy — maina sy matsiro.',
  },
  {
    name: 'Mofo sakay',
    category: MealCategory.BREAKFAST,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['spicy', 'fried', 'snack', 'street-food'],
    description: 'Mofo misy sakay nendasina — maharitra ny kibo.',
  },

  // === Sakafo Malagasy — Snacks & Desserts ===
  {
    name: 'Koba akondro',
    category: MealCategory.SNACK,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.SLOW,
    tags: ['banana', 'peanut', 'sweet', 'dessert'],
    description: "Koba vita tamin'akondro sy voanjo — mamy sy mafy.",
  },
  {
    name: 'Lasary voatabia',
    category: MealCategory.SNACK,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.QUICK,
    tags: ['tomato', 'fresh', 'condiment', 'light'],
    description: 'Voatabia sy tongolo voatapaka — manala hetaheta.',
  },
  {
    name: 'Bonbon coco',
    category: MealCategory.SNACK,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['coconut', 'sweet', 'dessert', 'traditional'],
    description: 'Bonbon vita tamin-dronono voanio sy siramamy — mamy be.',
  },
  {
    name: 'Godro-godro',
    category: MealCategory.SNACK,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['coconut', 'sweet', 'creamy', 'dessert'],
    description: 'Dessert vita tamin-dronono voanio sy lafarinina — malefaka sy mamy.',
  },
  {
    name: 'Sambosa',
    category: MealCategory.SNACK,
    cuisine: 'Malagasy',
    price: PriceRange.CHEAP,
    prepTime: PrepTime.MEDIUM,
    tags: ['fried', 'savory', 'snack', 'street-food'],
    description: "Mofo telo lafiny misy hena ao anatiny — nendasina mandra-pahorany.",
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
