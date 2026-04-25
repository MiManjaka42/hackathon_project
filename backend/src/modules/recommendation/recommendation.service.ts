import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dish, PriceRange, PrepTime } from '../dishes/dish.entity';
import { Preference, UserAction } from '../preferences/preference.entity';
import { User, BudgetLevel } from '../users/user.entity';
import { PreferencesService } from '../preferences/preferences.service';
import { UsersService } from '../users/users.service';

export interface ScoredDish {
  dish: Dish;
  score: number;
  explanation: string;
}

export interface RecommendationResponse {
  main: ScoredDish;
  alternatives: ScoredDish[];
}

// Maps budget levels to compatible price ranges
const BUDGET_PRICE_MAP: Record<BudgetLevel, PriceRange[]> = {
  [BudgetLevel.LOW]: [PriceRange.CHEAP],
  [BudgetLevel.MEDIUM]: [PriceRange.CHEAP, PriceRange.MODERATE],
  [BudgetLevel.HIGH]: [PriceRange.CHEAP, PriceRange.MODERATE, PriceRange.EXPENSIVE],
};

@Injectable()
export class RecommendationService {
  private readonly logger = new Logger(RecommendationService.name);

  constructor(
    @InjectRepository(Dish)
    private readonly dishRepo: Repository<Dish>,
    private readonly preferencesService: PreferencesService,
    private readonly usersService: UsersService,
  ) {}

  async getRecommendations(userId: string): Promise<RecommendationResponse> {
    const user = await this.usersService.findOne(userId);
    const allDishes = await this.dishRepo.find();
    const recentPrefs = await this.preferencesService.getRecentByUser(userId, 30);

    const scoredDishes = allDishes.map((dish) =>
      this.scoreDish(dish, user, recentPrefs),
    );

    // Sort by score descending
    scoredDishes.sort((a, b) => b.score - a.score);

    // Ensure we have at least 3 dishes
    if (scoredDishes.length < 3) {
      this.logger.warn(
        `Only ${scoredDishes.length} dishes available for recommendations`,
      );
    }

    return {
      main: scoredDishes[0],
      alternatives: scoredDishes.slice(1, 3),
    };
  }

  private scoreDish(
    dish: Dish,
    user: User,
    recentPrefs: Preference[],
  ): ScoredDish {
    let score = 10; // Base score
    const reasons: string[] = [];

    // --- 1. Preference Bonus/Penalty ---
    const dishPrefs = recentPrefs.filter((p) => p.dishId === dish.id);
    const acceptCount = dishPrefs.filter(
      (p) => p.action === UserAction.ACCEPTED,
    ).length;
    const rejectCount = dishPrefs.filter(
      (p) => p.action !== UserAction.ACCEPTED,
    ).length;

    if (acceptCount > 0) {
      const bonus = acceptCount * 5;
      score += bonus;
      reasons.push(`You've enjoyed this dish ${acceptCount} time(s) recently`);
    }
    if (rejectCount > 0) {
      const penalty = rejectCount * 3;
      score -= penalty;
      reasons.push(`You've passed on this ${rejectCount} time(s) recently`);
    }

    // --- 2. Cuisine Affinity ---
    const cuisineAccepts = recentPrefs.filter(
      (p) =>
        p.action === UserAction.ACCEPTED &&
        p.dish &&
        p.dish.cuisine === dish.cuisine &&
        p.dishId !== dish.id,
    ).length;
    if (cuisineAccepts > 0) {
      const bonus = Math.min(cuisineAccepts * 2, 8); // Cap at 8
      score += bonus;
      reasons.push(`You've been enjoying ${dish.cuisine} cuisine lately`);
    }

    // --- 3. Variety Penalty ---
    const now = new Date();
    const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const acceptedRecently = dishPrefs.filter(
      (p) => p.action === UserAction.ACCEPTED,
    );

    const last3DaysAccept = acceptedRecently.some(
      (p) => new Date(p.createdAt) >= threeDaysAgo,
    );
    const last7DaysAccept =
      !last3DaysAccept &&
      acceptedRecently.some((p) => new Date(p.createdAt) >= sevenDaysAgo);

    if (last3DaysAccept) {
      score -= 15;
      reasons.push("You had this very recently — let's mix it up!");
    } else if (last7DaysAccept) {
      score -= 8;
      reasons.push("You had this earlier this week");
    } else if (acceptedRecently.length === 0) {
      score += 2;
      reasons.push("Something new to try!");
    }

    // --- 4. Budget Match ---
    const compatiblePrices = BUDGET_PRICE_MAP[user.budget];
    if (compatiblePrices.includes(dish.price)) {
      score += 3;
      reasons.push('Fits your budget nicely');
    } else {
      score -= 5;
      reasons.push('Might be outside your usual budget');
    }

    // --- 5. Time Match (penalize slow if user rejects slow dishes) ---
    const slowRejections = recentPrefs.filter(
      (p) => p.action === UserAction.REJECTED_TOO_SLOW,
    ).length;
    if (dish.prepTime === PrepTime.SLOW && slowRejections > 0) {
      const penalty = Math.min(slowRejections * 3, 10);
      score -= penalty;
      reasons.push("Takes a while to prepare and you've preferred quicker meals");
    } else if (dish.prepTime === PrepTime.QUICK) {
      score += 2;
      reasons.push('Quick to prepare');
    }

    // --- 6. Expensive rejection signal ---
    const expensiveRejections = recentPrefs.filter(
      (p) => p.action === UserAction.REJECTED_TOO_EXPENSIVE,
    ).length;
    if (
      dish.price === PriceRange.EXPENSIVE &&
      expensiveRejections > 0
    ) {
      const penalty = Math.min(expensiveRejections * 3, 10);
      score -= penalty;
      reasons.push("You've been looking for more affordable options");
    }

    // --- 7. Tag Affinity ---
    if (dish.tags && dish.tags.length > 0) {
      const acceptedTags = new Set<string>();
      recentPrefs
        .filter((p) => p.action === UserAction.ACCEPTED && p.dish?.tags)
        .forEach((p) => p.dish.tags.forEach((t) => acceptedTags.add(t)));

      const matchingTags = dish.tags.filter((t) => acceptedTags.has(t));
      if (matchingTags.length > 0) {
        score += matchingTags.length;
        reasons.push(
          `Matches your taste: ${matchingTags.join(', ')}`,
        );
      }
    }

    // Build the explanation — pick the top 2 most relevant reasons
    const explanation =
      reasons.length > 0
        ? reasons.slice(0, 3).join('. ') + '.'
        : 'A great option to try today!';

    return { dish, score, explanation };
  }
}
