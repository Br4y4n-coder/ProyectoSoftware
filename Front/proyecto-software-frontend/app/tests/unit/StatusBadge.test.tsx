import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusBadge } from "~/components/common/ticketHelpers";
import type { TicketStatus } from "~/types";

/**
 * PRUEBAS UNITARIAS — StatusBadge
 *
 * Cubre todos los estados que acepta el back-end y un estado desconocido,
 * que antes tumbaba la pantalla de gestión de tickets.
 */
describe("StatusBadge — Pruebas Unitarias", () => {
  it("PU-STATUS-01 | Muestra una etiqueta para cada estado del back-end", () => {
    const estados: [TicketStatus, string][] = [
      ["abierto", "Abierto"],
      ["asignado", "Asignado"],
      ["en_proceso", "En proceso"],
      ["reabierto", "Reabierto"],
      ["resuelto", "Resuelto"],
      ["cerrado", "Cerrado"],
      ["vencido", "Vencido"],
      ["cancelado", "Cancelado"],
    ];
    for (const [estado, etiqueta] of estados) {
      const { unmount } = render(<StatusBadge status={estado} />);
      expect(screen.getByText(etiqueta)).toBeInTheDocument();
      unmount();
    }
  });

  it("PU-STATUS-02 | Un estado desconocido muestra su texto sin fallar", () => {
    render(<StatusBadge status={"en_revision" as TicketStatus} />);
    expect(screen.getByText("en_revision")).toBeInTheDocument();
  });
});
