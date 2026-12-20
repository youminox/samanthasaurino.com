import React from "react";
import type { Metadata } from "next";
import { ShippingPolicyClient } from "@/components/bahamonde/ShippingPolicyClient";

export const metadata: Metadata = {
  title: "Política de Envíos y Modalidades de Entrega",
  description:
    "Envío gratis + Gift Sorpresa desde S/ 299 a Lima y todo el Perú. Conoce nuestras 5 modalidades: Recojo en Atelier, Express 3h, Same Day, Next Day y Provincias vía Olva y Shalom.",
};

export default function BahamondeShippingPolicyPage() {
  return <ShippingPolicyClient />;
}
