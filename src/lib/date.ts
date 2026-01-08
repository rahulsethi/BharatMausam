import dayjs from 'dayjs';

export function formatTimeHHmm(iso: string): string {
  return dayjs(iso).format('HH:mm');
}

export function formatDateHuman(isoDate: string): string {
  return dayjs(isoDate).format('ddd, D MMM');
}
