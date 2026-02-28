import { type ReactNode, createContext, useContext, useState } from "react";

interface InquiryContextType {
  isOpen: boolean;
  defaultBoxType: string;
  openInquiry: (boxType?: string) => void;
  closeInquiry: () => void;
}

const InquiryContext = createContext<InquiryContextType | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultBoxType, setDefaultBoxType] = useState("");

  const openInquiry = (boxType = "") => {
    setDefaultBoxType(boxType);
    setIsOpen(true);
  };

  const closeInquiry = () => {
    setIsOpen(false);
  };

  return (
    <InquiryContext.Provider
      value={{ isOpen, defaultBoxType, openInquiry, closeInquiry }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used within InquiryProvider");
  return ctx;
}
