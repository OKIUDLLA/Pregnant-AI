export interface TrimesterDiet {
  trimester: 1 | 2 | 3
  title: string
  calorieIncrease: number
  keyNutrients: NutrientInfo[]
  recommendedFoods: FoodItem[]
  avoidFoods: FoodItem[]
  sampleMealPlan: DailyMealPlan[]
  tips: string[]
}

export interface NutrientInfo {
  name: string
  dailyAmount: string
  importance: string
  sources: string[]
}

export interface FoodItem {
  name: string
  category: string
  reason: string
}

export interface DailyMealPlan {
  day: string
  meals: {
    type: 'snídaně' | 'svačina' | 'oběd' | 'odpolední svačina' | 'večeře'
    description: string
  }[]
}
