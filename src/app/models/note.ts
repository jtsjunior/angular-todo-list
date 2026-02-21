export interface ListItem {
  id: number;
  text: string;
  completed: boolean;
}

export interface Note {
  id: number;
  title: string;
  items: ListItem[];
  isTodoList: boolean;
}
