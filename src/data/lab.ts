/** Innovation Lab notes. Robotics is shown as an INTEREST area — confirm before changing the wording. */
export interface LabNote { id: string; code: string; title: string; text: string; status: string }

export const labNotes: LabNote[] = [
  { id: 'n1', code: 'LAB-01', title: 'Robotics [CONFIRM]', text: '[ADD WHAT YOU ARE EXPLORING IN ROBOTICS — interest only, unless confirmed]', status: 'Exploring' },
  { id: 'n2', code: 'LAB-02', title: '[EXPERIMENT / INTEREST]', text: '[ADD A SHORT NOTE]', status: '[STATUS]' },
  { id: 'n3', code: 'LAB-03', title: '[EXPERIMENT / INTEREST]', text: '[ADD A SHORT NOTE]', status: '[STATUS]' },
]
