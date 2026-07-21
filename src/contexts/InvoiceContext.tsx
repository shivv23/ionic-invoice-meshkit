import { createContext, useContext } from "react";

export interface InvoiceContextValue {
  selectedFile: string;
  setSelectedFile: (file: string) => void;
  billType: number;
  setBillType: (type: number) => void;
  showMenu: boolean;
  setShowMenu: (show: boolean) => void;
}

export const InvoiceContext = createContext<InvoiceContextValue | null>(null);

export function useInvoice(): InvoiceContextValue {
  const ctx = useContext(InvoiceContext);
  if (!ctx) {
    throw new Error("useInvoice must be used within an InvoiceProvider");
  }
  return ctx;
}
