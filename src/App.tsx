import type { Client } from "@osdk/client";
import { OsdkProvider } from "@osdk/react";
import { ServicesProvider, type Services } from "./app/services.tsx";
import { ContactsApp } from "./components/ContactsApp.tsx";

export interface AppProps {
  readonly client: Client;
  readonly services: Services;
}

export function App({ client, services }: AppProps) {
  return (
    <OsdkProvider client={client}>
      <ServicesProvider services={services}>
        <div className="awai-ui o-root">
          <ContactsApp />
        </div>
      </ServicesProvider>
    </OsdkProvider>
  );
}
