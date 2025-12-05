// Order management utility
// This will be replaced with actual API calls later

const ORDERS_KEY = "posify_orders";
const TABLES_KEY = "posify_tables";

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface SavedOrder {
  tableId: number;
  orderItems: OrderItem[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type TableStatus = "free" | "occupied" | "paid";

export interface Table {
  id: number;
  number: number;
  status: TableStatus;
}

export const orderService = {
  // Get all saved orders
  getOrders: (): SavedOrder[] => {
    if (typeof window === "undefined") return [];
    const orders = localStorage.getItem(ORDERS_KEY);
    if (!orders) return [];
    try {
      return JSON.parse(orders) as SavedOrder[];
    } catch {
      return [];
    }
  },

  // Get order for a specific table
  getOrderByTable: (tableId: number): SavedOrder | null => {
    const orders = orderService.getOrders();
    return orders.find((order) => order.tableId === tableId) || null;
  },

  // Save or update order for a table
  saveOrder: (tableId: number, orderItems: OrderItem[], notes: string): void => {
    if (typeof window === "undefined") return;
    const orders = orderService.getOrders();
    const existingOrderIndex = orders.findIndex((order) => order.tableId === tableId);

    const orderData: SavedOrder = {
      tableId,
      orderItems,
      notes,
      createdAt: existingOrderIndex >= 0 ? orders[existingOrderIndex].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (existingOrderIndex >= 0) {
      orders[existingOrderIndex] = orderData;
    } else {
      orders.push(orderData);
    }

    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    
    // Update table status to occupied
    orderService.updateTableStatus(tableId, "occupied");
  },

  // Delete order for a table
  deleteOrder: (tableId: number): void => {
    if (typeof window === "undefined") return;
    const orders = orderService.getOrders();
    const filteredOrders = orders.filter((order) => order.tableId !== tableId);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(filteredOrders));
    
    // Update table status to free
    orderService.updateTableStatus(tableId, "free");
  },

  // Get all tables
  getTables: (): Table[] => {
    if (typeof window === "undefined") return [];
    const tables = localStorage.getItem(TABLES_KEY);
    if (!tables) return [];
    try {
      return JSON.parse(tables) as Table[];
    } catch {
      return [];
    }
  },

  // Save tables
  saveTables: (tables: Table[]): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(TABLES_KEY, JSON.stringify(tables));
  },

  // Update table status
  updateTableStatus: (tableId: number, status: TableStatus): void => {
    if (typeof window === "undefined") return;
    const tables = orderService.getTables();
    const updatedTables = tables.map((table) =>
      table.id === tableId ? { ...table, status } : table
    );
    orderService.saveTables(updatedTables);
  },

  // Initialize default tables if none exist
  initializeTables: (defaultTables: Table[]): void => {
    if (typeof window === "undefined") return;
    const existingTables = orderService.getTables();
    if (existingTables.length === 0) {
      orderService.saveTables(defaultTables);
    }
  },
};

