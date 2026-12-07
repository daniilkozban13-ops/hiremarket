// =====================================================================
// Типы профиля человека на «Кворуме».
// Что в профиле — docs/kvorum/plan.md, правила — docs/kvorum/rules.md.
// =====================================================================

import type { DirectionId } from '../catalog/types'

export type ProfileId = string

// ---------------------------------------------------------------------
// Кто может писать мне в личные сообщения (правила, п. 6):
//   all         — все;
//   my_events   — только участники событий, куда я иду;
//   nobody      — никто (друзья и уже начатые диалоги остаются).
// ---------------------------------------------------------------------
export type WhoCanWrite = 'all' | 'my_events' | 'nobody'

// Шесть видов уведомлений, их можно включать и выключать по одному.
export type NotificationType =
  | 'remind' // напомнить за день до события
  | 'follow' // новые события организаторов, на которых я подписан
  | 'messages' // новые сообщения и запросы
  | 'matches' // совпадения и знакомство недели
  | 'seats' // появились билеты или места на курс
  | 'digest' // подборка недели по моим направлениям

// Куда присылать уведомления: в приложение, на почту или туда и туда.
export type NotificationChannel = 'app' | 'email' | 'both'

// ---------------------------------------------------------------------
// «Могу рассказать о…»: направление из каталога + пара слов своими словами.
// Пример: { directionId: '4-14', text: 'цифровые подстанции' }
// По правилам таких пунктов не больше 3.
// ---------------------------------------------------------------------
export interface CanTell {
  readonly directionId: DirectionId
  readonly text: string
}

// ---------------------------------------------------------------------
// Приватность. Отдельный объект внутри профиля — так его удобно
// показывать одним блоком в настройках и менять целиком.
// ---------------------------------------------------------------------
export interface Privacy {
  // показывать меня в «Кто идёт» на событиях
  readonly showInGoing: boolean
  // «Ищу компанию»: предлагать меня людям с общими интересами
  readonly lookingForCompany: boolean
  // участвовать в «Знакомстве недели»
  readonly weeklyMatch: boolean
  // можно ли найти меня поиском по имени
  readonly findableByName: boolean
  readonly whoCanWrite: WhoCanWrite
}

export interface Notifications {
  // Record<NotificationType, boolean> — для КАЖДОГО из шести видов
  // обязательно true (включено) или false (выключено). Забыть один нельзя.
  readonly enabled: Record<NotificationType, boolean>
  readonly channel: NotificationChannel
}

// ---------------------------------------------------------------------
// ПРОФИЛЬ.
// Обязательные поля — то, без чего регистрацию не закончить (правила, п. 10):
// имя, почта, город, интересы. Остальное можно заполнить позже — поэтому с ?.
// ---------------------------------------------------------------------
export interface Profile {
  readonly id: ProfileId
  readonly name: string
  readonly email: string
  readonly city: string
  // работа — необязательно
  readonly position?: string // «Финансовый аналитик»
  readonly company?: string // «Энергосетевая компания»
  readonly doing?: string // «Считаю окупаемость сетевых проектов»
  readonly about?: string
  // дата рождения 'ГГГГ-ММ-ДД' — нужна только для билетов 18+
  readonly birthDate?: string
  // «Мои направления»: от 3 до 15 id из каталога
  readonly interests: readonly DirectionId[]
  // «Могу рассказать о…»: до 3 пунктов
  readonly canTell: readonly CanTell[]
  // «Хочу разобраться в…»: до 5 id из ВСЕГО каталога
  readonly wantToLearn: readonly DirectionId[]
  readonly privacy: Privacy
  readonly notifications: Notifications
}

// ---------------------------------------------------------------------
// Приватность по умолчанию — для нового профиля.
//
// Здесь записано бизнес-правило: по умолчанию человек СКРЫТ из «Кто идёт»
// и не ищет компанию. Открыться — его собственный выбор. Так безопаснее:
// никто не окажется на виду, не зная об этом.
// ---------------------------------------------------------------------
export const DEFAULT_PRIVACY: Privacy = {
  showInGoing: false,
  lookingForCompany: false,
  weeklyMatch: true,
  findableByName: true,
  whoCanWrite: 'my_events',
}
