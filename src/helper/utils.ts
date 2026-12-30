export const getShortTitle = (title: string, words = 3) =>
  title.split(/\s+/).slice(0, words).join(' ')

export const imageUrl = (file: string) =>
  `${import.meta.env.BASE_URL}images/${file}`
