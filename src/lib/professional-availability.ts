const availableLocationsByService: Readonly<Record<string, readonly string[]>> = {
  // Add a service slug with its covered location slugs when at least one
  // professional is ready to receive requests for that combination.
};

export function hasAvailableProfessionals(
  serviceSlug: string,
  locationSlug: string
): boolean {
  return availableLocationsByService[serviceSlug]?.includes(locationSlug) ?? false;
}
