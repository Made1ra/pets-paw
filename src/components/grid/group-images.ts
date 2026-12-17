const GRID_SIZE = 5;

export default function groupImages<T>(images: readonly T[]) {
  return Array.from(
    { length: Math.ceil(images.length / GRID_SIZE) },
    (_, index) => {
      const start = index * GRID_SIZE;

      return images.slice(start, start + GRID_SIZE);
    },
  );
}
