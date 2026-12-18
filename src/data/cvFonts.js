export const CV_FONTS = [
  { id: 'inter', name: 'Inter', family: 'Inter, Arial, sans-serif' },
  { id: 'arial', name: 'Arial', family: 'Arial, "Liberation Sans", sans-serif' },
  { id: 'georgia', name: 'Georgia', family: 'Georgia, "Times New Roman", serif' },
  { id: 'fraunces', name: 'Fraunces', family: 'Fraunces, Georgia, serif' },
  { id: 'times', name: 'Times New Roman', family: '"Times New Roman", "Liberation Serif", serif' },
]

export const getCvFont = (id) => CV_FONTS.find(font => font.id === id)
