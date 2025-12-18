import { Server } from "miragejs";
import { sales, subscriptions } from "./index";

if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  if (!window.__mirageServer) {
    window.__mirageServer = new Server({
      routes() {
        this.namespace = "/api"; // only ONE /api prefix

        this.get("/sales/", () => sales);
        this.get("/subscriptions/", () => subscriptions);

        this.get("/totals/", () => ({
          salesTotal: 3000,
          subscriptionsTotal: 1500
        }));
      }
    });
  }
}
