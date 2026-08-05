export const avatarOptions = [
  { id: 'dog', emoji: '🐶', label: 'Perro', accent: 'from-amber-200 via-orange-100 to-white' },
  { id: 'cat', emoji: '🐱', label: 'Gato', accent: 'from-rose-200 via-pink-100 to-white' },
  { id: 'fox', emoji: '🦊', label: 'Zorro', accent: 'from-orange-200 via-amber-100 to-white' },
  { id: 'rabbit', emoji: '🐰', label: 'Conejo', accent: 'from-violet-200 via-fuchsia-100 to-white' },
  { id: 'panda', emoji: '🐼', label: 'Panda', accent: 'from-slate-200 via-slate-100 to-white' },
  { id: 'owl', emoji: '🦉', label: 'Buho', accent: 'from-teal-200 via-cyan-100 to-white' },
] as const

export function getAvatarOption(avatarId?: string) {
  return avatarOptions.find((avatar) => avatar.id === avatarId) ?? avatarOptions[0]
}
