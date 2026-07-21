declare module "../components/socialcalc/index.js" {
  export function getDeviceType(): string;
  export function initializeApp(data: string): void;
  export function activateFooterButton(index: number): void;
  export function viewFile(name: string, content: string): void;
  export function getSpreadsheetContent(): string;
  export function getCurrentHTMLContent(): string;
}

declare module "../socialcalc/index.js" {
  export function getDeviceType(): string;
  export function initializeApp(data: string): void;
  export function activateFooterButton(index: number): void;
  export function viewFile(name: string, content: string): void;
  export function getSpreadsheetContent(): string;
  export function getCurrentHTMLContent(): string;
}
