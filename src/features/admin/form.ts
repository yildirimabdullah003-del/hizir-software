import { startTransition, type FormEvent } from "react";

/**
 * React 19, `action` ile gönderilen formu işlem bitince sıfırlar; hata dönerse
 * yazılanlar kaybolur. Bu yardımcı formu elle gönderir, alanlar yerinde kalır.
 */
export function keepInput(action: (data: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };
}
