import { CoffeeFlavorProfilesType } from '../models/CoffeeFlavorPreferences/coffee-flavor-profiles-type';
import { CoffeeFlavorPreferences } from '../static-data/coffee-flavor-preferences';

class CoffeeFlavorPreferencesService {
  public getCoffeeFlavorProfiles(): CoffeeFlavorProfilesType[] {
    return CoffeeFlavorPreferences['CoffeeFlavorProfilesType'];
  }
}
export const coffeeFlavorPreferencesService: CoffeeFlavorPreferencesService = new CoffeeFlavorPreferencesService();
