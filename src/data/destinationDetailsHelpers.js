export function getDestinationById(destinations, id) {
  return destinations.find(
    (item) =>
      String(item.id).toLowerCase() === String(id).toLowerCase() ||
      item.slug?.toLowerCase() === String(id).toLowerCase()
  );
}

export function getRelatedDestinations(destinations, currentPlace, limit = 3) {
  if (!currentPlace) return [];

  const sameCategory = destinations.filter(
    (item) =>
      item.id !== currentPlace.id &&
      item.category?.toLowerCase() === currentPlace.category?.toLowerCase()
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const others = destinations.filter(
    (item) =>
      item.id !== currentPlace.id &&
      !sameCategory.some((existing) => existing.id === item.id)
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export function buildGoogleMapsUrl(place) {
  const query = encodeURIComponent(
    `${place.name}, ${place.location || "Mysuru, Karnataka"}`
  );
  return `https://google.com/maps?q=${query}`;
}
