export type SportType = 'football' | 'athletics' | 'tennis' | 'basketball' | 'marathon';

export interface SportEvent {
  id: string;
  title: string;
  type: SportType;
  date: Date;
  time: string;
  location: string;
  gender?: 'masculino' | 'femenino';
  isFinal?: boolean;
  category?: string;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  events: SportEvent[];
}
