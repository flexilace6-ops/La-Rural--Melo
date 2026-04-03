import { useState } from "react";

const menuItems = [
  // TODOS - 1 de cada categoría (los primeros de cada sección)
  // CAFETERÍA
  { id: 1, name: "Café La Rural", category: "Cafetería", price: 260, desc: "Café especial de la casa con crema, whisky y canela. Una experiencia única.", emoji: "☕", tag: "⭐ Firma" },
  // SANDWICHES & TOSTADAS
  { id: 2, name: "Sándwich La Rural", category: "Sándwiches", price: 620, desc: "Caliente con huevo, palmitos, aceitunas, panceta, morrón, tomate y mozzarella.", emoji: "🥪", tag: "⭐ Más pedido" },
  // JUGOS
  { id: 3, name: "Jugo de Naranja", category: "Jugos & Bebidas", price: 220, desc: "Jugo natural de naranjas exprimidas al momento o limonada fresca.", emoji: "🍊", tag: "" },
  // COCINA
  { id: 4, name: "Suprema La Rural", category: "Cocina", price: 790, desc: "Suprema de pollo con cebollas caramelizadas y papas rústicas.", emoji: "🍗", tag: "❤️ Favorito" },
  // PARRILLA
  { id: 5, name: "Asado La Rural", category: "Parrilla", price: 580, desc: "Asado de tira con brochettes de verduras asadas al carbón.", emoji: "🥩", tag: "🔥 Clásico" },
  // DE MAR
  { id: 6, name: "Salmón Grillé", category: "De Mar", price: 910, desc: "Salmón fresco a la plancha con ensalada casera.", emoji: "🐟", tag: "" },
  // PASTAS
  { id: 7, name: "Sorrentinos de Jamón", category: "Pastas", price: 530, desc: "Sorrentinos rellenos de jamón y mozzarella, con salsa a elección.", emoji: "🍝", tag: "" },
  // ENTRADAS
  { id: 8, name: "Provolonera Grande", category: "Entradas", price: 390, desc: "Provolone gratinado a la parrilla, dorado por fuera y fundido por dentro.", emoji: "🧀", tag: "" },
  // ENSALADAS
  { id: 9, name: "Ensalada La Rural", category: "Ensaladas", price: 590, desc: "Lechuga, tomate, atún, tostadas, aceitunas, queso gruyere y aderezo.", emoji: "🥗", tag: "" },
  // POSTRES
  { id: 10, name: "Copa La Rural", category: "Postres", price: 420, desc: "Mousse, helado, chocolate tibio y nueces. El postre emblema de la casa.", emoji: "🍨", tag: "❤️ Favorito" },
  // CERVEZAS & VINOS
  { id: 11, name: "Patagonia 3/4 L", category: "Cervezas & Vinos", price: 360, desc: "Cerveza Patagonia rubia en botella 3/4 litro, bien fría.", emoji: "🍺", tag: "" },

  // CAFETERÍA (3 productos)
  { id: 12, name: "Capuccino", category: "Cafetería", price: 190, desc: "Capuccino cremoso con leche vaporizada y espuma suave.", emoji: "☕", tag: "" },
  { id: 13, name: "Café Suizo", category: "Cafetería", price: 260, desc: "Café especial con cognac y crema batida.", emoji: "☕", tag: "" },
  { id: 14, name: "Chocolate Caliente", category: "Cafetería", price: 240, desc: "Chocolate caliente con merengue artesanal.", emoji: "🍫", tag: "" },

  // SÁNDWICHES (3 productos)
  { id: 15, name: "Sándwich Mixto", category: "Sándwiches", price: 260, desc: "Sándwich clásico mixto de jamón y queso.", emoji: "🥪", tag: "" },
  { id: 16, name: "Sándwich Napolitano", category: "Sándwiches", price: 490, desc: "Caliente napolitano con mozzarella y gustos a elección.", emoji: "🥪", tag: "" },
  { id: 17, name: "Sándwich Olímpico", category: "Sándwiches", price: 490, desc: "Triple sándwich con variedad de fiambres y vegetales.", emoji: "🥪", tag: "" },

  // JUGOS & BEBIDAS (3 productos)
  { id: 18, name: "Jugo de Frutillas", category: "Jugos & Bebidas", price: 280, desc: "Jugo natural de frutillas frescas de temporada.", emoji: "🍓", tag: "" },
  { id: 19, name: "Agua Mineral 600ml", category: "Jugos & Bebidas", price: 95, desc: "Agua mineral natural o con sabor en botella 600ml.", emoji: "💧", tag: "" },
  { id: 20, name: "Refresco 1L", category: "Jugos & Bebidas", price: 190, desc: "Refrescos varios en botella 1 litro bien fría.", emoji: "🥤", tag: "" },

  // COCINA (3 productos)
  { id: 21, name: "Bife Ancho a la Pimienta", category: "Cocina", price: 690, desc: "Bife ancho jugoso con salsa de pimienta negra.", emoji: "🥩", tag: "" },
  { id: 22, name: "Pollo a la Mostaza Dijon", category: "Cocina", price: 720, desc: "Pollo en salsa de mostaza Dijon acompañado de papas fritas.", emoji: "🍗", tag: "" },
  { id: 23, name: "Costillas de Cerdo", category: "Cocina", price: 650, desc: "Costillas de cerdo con puré de manzanas casero.", emoji: "🍖", tag: "" },

  // PARRILLA (3 productos)
  { id: 24, name: "Picaña", category: "Parrilla", price: 520, desc: "Picaña entera a las brasas, corte premium uruguayo.", emoji: "🥩", tag: "" },
  { id: 25, name: "Bife Ancho", category: "Parrilla", price: 530, desc: "Bife ancho a la parrilla, jugoso y en su punto justo.", emoji: "🥩", tag: "" },
  { id: 26, name: "Chorizo", category: "Parrilla", price: 180, desc: "Chorizo artesanal a las brasas, crocante por fuera.", emoji: "🌭", tag: "" },

  // DE MAR (3 productos)
  { id: 27, name: "Lenguado Mediterráneo", category: "De Mar", price: 890, desc: "Lenguado con preparación mediterránea y puré de papas.", emoji: "🐟", tag: "" },
  { id: 28, name: "Rabas con Salsa Golf", category: "De Mar", price: 590, desc: "Aros de calamar fritos con salsa golf casera.", emoji: "🦑", tag: "🔥 Clásico" },
  { id: 29, name: "Risotto de Mariscos", category: "De Mar", price: 880, desc: "Risotto cremoso con frutos del mar frescos.", emoji: "🍚", tag: "" },

  // PASTAS (3 productos)
  { id: 30, name: "Raviolones de Salmón", category: "Pastas", price: 590, desc: "Raviolones de masa de remolacha rellenos de salmón.", emoji: "🍝", tag: "" },
  { id: 31, name: "Spaghetti", category: "Pastas", price: 360, desc: "Spaghetti artesanal con salsa a elección: filetto, rosa, bolognesa y más.", emoji: "🍝", tag: "" },
  { id: 32, name: "Sorrentinos Dambo Bondiola", category: "Pastas", price: 530, desc: "Sorrentinos de masa de espinaca rellenos de dambo y bondiola.", emoji: "🍝", tag: "" },

  // ENTRADAS (3 productos)
  { id: 33, name: "Bocconcini di Parma", category: "Entradas", price: 680, desc: "Bocaditos de jamón de Parma, entrada gourmet de la casa.", emoji: "🍢", tag: "" },
  { id: 34, name: "Milanesas de Queso", category: "Entradas", price: 590, desc: "Milanesas de queso con ensalada verde y salsa de tomates.", emoji: "🧀", tag: "" },
  { id: 35, name: "Degustación Pastas Fritas", category: "Entradas", price: 590, desc: "Degustación de pastas fritas artesanales con salsa de soja.", emoji: "🥟", tag: "" },

  // ENSALADAS (3 productos)
  { id: 36, name: "Ensalada César", category: "Ensaladas", price: 590, desc: "Lechuga, tomate, suprema grillé, tostadas, palmitos, gruyére y aderezo.", emoji: "🥗", tag: "" },
  { id: 37, name: "Ensalada Caprese", category: "Ensaladas", price: 260, desc: "Tomate, mozzarella fresca y albahaca con aceite de oliva.", emoji: "🥗", tag: "" },
  { id: 38, name: "Ensalada Mixta", category: "Ensaladas", price: 240, desc: "Lechuga, tomate y cebolla. Fresca y liviana.", emoji: "🥗", tag: "" },

  // POSTRES (3 productos)
  { id: 39, name: "Cheesecake Frutos Rojos", category: "Postres", price: 380, desc: "Cheesecake cremoso con coulis de frutos rojos.", emoji: "🍰", tag: "" },
  { id: 40, name: "Flan Casero", category: "Postres", price: 320, desc: "Flan casero con dulce de leche o crema Chantilly.", emoji: "🍮", tag: "" },
  { id: 41, name: "Frutillas con Crema", category: "Postres", price: 420, desc: "Frutillas frescas con crema Chantilly batida al momento.", emoji: "🍓", tag: "" },

  // CERVEZAS & VINOS (3 productos)
  { id: 42, name: "Vino Don Pascual Reserva", category: "Cervezas & Vinos", price: 620, desc: "Vino reserva uruguayo, botella entera.", emoji: "🍷", tag: "" },
  { id: 43, name: "Stella Artois 1L", category: "Cervezas & Vinos", price: 330, desc: "Stella Artois en botella 1 litro bien fría.", emoji: "🍺", tag: "" },
];

const orders = [
  { id: "#0041", client: "María González", items: "Asado La Rural, Patagonia 3/4 L", total: 940, status: "En cocina", time: "12:34", phone: "099-123456" },
  { id: "#0042", client: "Jorge Fernández", items: "Bife Ancho a la Pimienta, Vino Don Pascual", total: 1310, status: "Listo", time: "12:41", phone: "098-654321" },
  { id: "#0043", client: "Ana Rodríguez", items: "Sorrentinos de Jamón, Copa La Rural", total: 950, status: "Pendiente", time: "12:55", phone: "097-112233" },
  { id: "#0044", client: "Luis Pérez", items: "Salmón Grillé, Cheesecake Frutos Rojos", total: 1290, status: "Entregado", time: "11:20", phone: "096-445566" },
];

const clients = [
  { id: 1, name: "María González", phone: "099-123456", visits: 14, lastOrder: "Asado La Rural con brochettes de verduras", spent: 18200, type: "VIP", emoji: "👑" },
  { id: 2, name: "Jorge Fernández", phone: "098-654321", visits: 6, lastOrder: "Bife Ancho a la Pimienta con papas noisettes", spent: 7840, type: "Regular", emoji: "⭐" },
  { id: 3, name: "Ana Rodríguez", phone: "097-112233", visits: 2, lastOrder: "Sorrentinos de Jamón y Mozzarella con salsa rosa", spent: 1900, type: "Nuevo", emoji: "🌱" },
  { id: 4, name: "Luis Pérez", phone: "096-445566", visits: 9, lastOrder: "Salmón con Crema de Mariscos y noisettes", spent: 11610, type: "Regular", emoji: "⭐" },
];

const statusColor = { "Pendiente": "#f59e0b", "En cocina": "#3b82f6", "Listo": "#10b981", "Entregado": "#6b7280" };
const typeColor = { "VIP": "#f59e0b", "Regular": "#3b82f6", "Nuevo": "#10b981" };

const categories = [
  "Todos", "Cafetería", "Sándwiches", "Jugos & Bebidas", "Cocina",
  "Parrilla", "De Mar", "Pastas", "Entradas", "Ensaladas", "Postres", "Cervezas & Vinos"
];

// For "Todos", show only 1 per category (first item of each)
const todosItems = (() => {
  const seen = new Set();
  return menuItems.filter(item => {
    if (!seen.has(item.category)) { seen.add(item.category); return true; }
    return false;
  });
})();

export default function App() {
  const [screen, setScreen] = useState("menu");
  const [catFilter, setCatFilter] = useState("Todos");
  const [cart, setCart] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [msgType, setMsgType] = useState(null);
  const [sentMsg, setSentMsg] = useState(false);

  const getFiltered = () => {
    if (catFilter === "Todos") return todosItems;
    return menuItems.filter(i => i.category === catFilter);
  };
  const filtered = getFiltered();

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(c => c.id === item.id);
      if (ex) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const sendMsg = (type) => {
    setMsgType(type);
    setSentMsg(true);
    setTimeout(() => setSentMsg(false), 2500);
  };

  const nav = [
    { id: "menu", label: "Menú", icon: "🍽️" },
    { id: "pedidos", label: "Pedidos", icon: "📋" },
    { id: "clientes", label: "Clientes", icon: "👥" },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: "#0f0e0c",
      minHeight: "100vh",
      color: "#f5f0e8",
      maxWidth: 420,
      margin: "0 auto",
      position: "relative",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a00 0%, #2d1200 100%)",
        padding: "18px 20px 14px",
        borderBottom: "1px solid #3d2000",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🔥</span>
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: "#f97316", letterSpacing: 1 }}>La Rural Melo</div>
          </div>
          {cart.length > 0 && (
            <div style={{ marginLeft: "auto", background: "#f97316", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: "bold" }}>
              🛒 {cart.reduce((a, c) => a + c.qty, 0)}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 80 }}>

        {/* ===== MENU ===== */}
        {screen === "menu" && (
          <div>
            {/* Categories */}
            <div style={{ padding: "14px 16px 8px", display: "flex", gap: 8, overflowX: "auto" }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setCatFilter(cat)} style={{
                  background: catFilter === cat ? "#f97316" : "#1e1a14",
                  color: catFilter === cat ? "#fff" : "#a8927a",
                  border: catFilter === cat ? "none" : "1px solid #3d2e1e",
                  borderRadius: 20, padding: "6px 14px", fontSize: 12,
                  cursor: "pointer", whiteSpace: "nowrap", fontWeight: catFilter === cat ? "bold" : "normal",
                  transition: "all 0.2s",
                }}>
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Items */}
            <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.map(item => (
                <div key={item.id} style={{
                  background: "#1a1410",
                  borderRadius: 16,
                  padding: 16,
                  border: "1px solid #2d2218",
                  display: "flex",
                  gap: 14,
                  alignItems: "center",
                }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: 12,
                    background: "linear-gradient(135deg, #2d1a00, #3d2500)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 36, flexShrink: 0,
                    border: "1px solid #3d2800",
                  }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ fontSize: 14, fontWeight: "bold", color: "#f5f0e8", paddingRight: 4 }}>{item.name}</div>
                      {item.tag && <div style={{ fontSize: 10, background: "#2d1a00", color: "#f97316", borderRadius: 10, padding: "2px 7px", flexShrink: 0 }}>{item.tag}</div>}
                    </div>
                    <div style={{ fontSize: 11, color: "#8a7a6a", marginTop: 3, lineHeight: 1.4 }}>{item.desc}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                      <div style={{ fontSize: 16, fontWeight: "bold", color: "#f97316" }}>${item.price}</div>
                      <button onClick={() => addToCart(item)} style={{
                        background: "#f97316", color: "#fff", border: "none",
                        borderRadius: 20, padding: "5px 14px", fontSize: 12,
                        cursor: "pointer", fontWeight: "bold",
                      }}>
                        + Agregar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart summary */}
            {cart.length > 0 && (
              <div style={{
                margin: "0 16px 16px",
                background: "linear-gradient(135deg, #1c1200, #2a1800)",
                borderRadius: 14, padding: 14,
                border: "1px solid #f97316",
              }}>
                <div style={{ fontSize: 13, fontWeight: "bold", color: "#f97316", marginBottom: 8 }}>🛒 Tu pedido</div>
                {cart.map(c => (
                  <div key={c.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#c4a882", marginBottom: 4 }}>
                    <span>{c.name} x{c.qty}</span>
                    <span>${c.price * c.qty}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid #3d2800", marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: "bold", color: "#f5f0e8" }}>Total</span>
                  <span style={{ fontWeight: "bold", color: "#f97316" }}>${cart.reduce((a, c) => a + c.price * c.qty, 0)}</span>
                </div>
                <button onClick={() => setCart([])} style={{
                  width: "100%", marginTop: 10, background: "#f97316", color: "#fff",
                  border: "none", borderRadius: 10, padding: "10px", fontSize: 13,
                  cursor: "pointer", fontWeight: "bold",
                }}>
                  Enviar pedido por WhatsApp 💬
                </button>
              </div>
            )}

            {/* WhatsApp Bot Banner — BOTTOM of menu */}
            <div style={{
              margin: "0 16px 16px",
              background: "linear-gradient(135deg, #064e3b, #065f46)",
              borderRadius: 14,
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              border: "1px solid #047857",
            }}>
              <span style={{ fontSize: 32 }}>💬</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: "bold", color: "#6ee7b7" }}>Bot de WhatsApp activo</div>
                <div style={{ fontSize: 11, color: "#a7f3d0", marginTop: 2 }}>Pedí directo desde WhatsApp</div>
              </div>
              <div style={{ background: "#10b981", borderRadius: 20, padding: "6px 12px", fontSize: 11, fontWeight: "bold", cursor: "pointer" }}>
                Abrir →
              </div>
            </div>
          </div>
        )}

        {/* ===== PEDIDOS ===== */}
        {screen === "pedidos" && (
          <div style={{ padding: 16 }}>
            <div style={{ fontSize: 16, fontWeight: "bold", color: "#f5f0e8", marginBottom: 4 }}>Pedidos de hoy</div>
            <div style={{ fontSize: 12, color: "#8a7a6a", marginBottom: 16 }}>Jueves 2 de Abril · {orders.length} pedidos</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
              {[
                { label: "Pendientes", val: orders.filter(o => o.status === "Pendiente").length, color: "#f59e0b" },
                { label: "En cocina", val: orders.filter(o => o.status === "En cocina").length, color: "#3b82f6" },
                { label: "Listos", val: orders.filter(o => o.status === "Listo").length, color: "#10b981" },
              ].map(s => (
                <div key={s.label} style={{ background: "#1a1410", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: `1px solid ${s.color}33` }}>
                  <div style={{ fontSize: 22, fontWeight: "bold", color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: "#8a7a6a" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {orders.map(order => (
              <div key={order.id} style={{
                background: "#1a1410", borderRadius: 14, padding: 14,
                border: "1px solid #2d2218", marginBottom: 10,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: "bold", color: "#f97316" }}>{order.id}</span>
                    <span style={{ fontSize: 12, color: "#f5f0e8" }}>{order.client}</span>
                  </div>
                  <span style={{
                    background: statusColor[order.status] + "22",
                    color: statusColor[order.status],
                    borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: "bold",
                  }}>
                    {order.status}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: "#8a7a6a", marginBottom: 8 }}>{order.items}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "#a8927a" }}>⏱ {order.time}</span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <button style={{ background: "#064e3b", color: "#6ee7b7", border: "none", borderRadius: 8, padding: "5px 10px", fontSize: 11, cursor: "pointer" }}>
                      💬 WhatsApp
                    </button>
                    <span style={{ fontSize: 14, fontWeight: "bold", color: "#f97316" }}>${order.total}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== CLIENTES ===== */}
        {screen === "clientes" && (
          <div style={{ padding: 16 }}>
            {selectedClient ? (
              <div>
                <button onClick={() => { setSelectedClient(null); setSentMsg(false); }} style={{
                  background: "transparent", color: "#f97316", border: "none", cursor: "pointer",
                  fontSize: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 6,
                }}>← Volver</button>

                <div style={{ background: "#1a1410", borderRadius: 16, padding: 20, border: "1px solid #2d2218", marginBottom: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>{selectedClient.emoji}</div>
                  <div style={{ fontSize: 18, fontWeight: "bold", color: "#f5f0e8" }}>{selectedClient.name}</div>
                  <div style={{ fontSize: 12, color: "#8a7a6a" }}>{selectedClient.phone}</div>
                  <div style={{
                    display: "inline-block", marginTop: 8,
                    background: typeColor[selectedClient.type] + "22",
                    color: typeColor[selectedClient.type],
                    borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: "bold",
                  }}>
                    Cliente {selectedClient.type}
                  </div>
                </div>

                <div style={{ background: "#1a1410", borderRadius: 12, padding: 12, border: "1px solid #2d2218", marginBottom: 14 }}>
                  <div style={{ fontSize: 11, color: "#8a7a6a", marginBottom: 4 }}>Último consumo</div>
                  <div style={{ fontSize: 12, color: "#f5f0e8" }}>🍽️ {selectedClient.lastOrder}</div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
                  {[
                    { label: "Visitas", val: selectedClient.visits },
                    { label: "Total gastado", val: `$${selectedClient.spent.toLocaleString()}` },
                  ].map(s => (
                    <div key={s.label} style={{ background: "#1a1410", borderRadius: 12, padding: 12, textAlign: "center", border: "1px solid #2d2218" }}>
                      <div style={{ fontSize: 18, fontWeight: "bold", color: "#f97316" }}>{s.val}</div>
                      <div style={{ fontSize: 10, color: "#8a7a6a", marginTop: 2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: 13, fontWeight: "bold", color: "#f5f0e8", marginBottom: 10 }}>Enviar mensaje por WhatsApp</div>

                {[
                  { type: "post", label: "✅ Mensaje post-compra", msg: `¡Hola ${selectedClient.name}! Gracias por visitarnos en La Rural Melo 🔥 Esperamos que hayas disfrutado tu pedido. ¡Hasta pronto!` },
                  { type: "promo", label: "🎉 Promoción especial", msg: `¡Hola ${selectedClient.name}! Este fin de semana tenemos 2x1 en provoloneras y descuento en nuestra parrilla. ¡Te esperamos en La Rural Melo! 🥩🔥` },
                  { type: "vip", label: "👑 Beneficio VIP", msg: `¡Hola ${selectedClient.name}! Por ser uno de nuestros clientes más fieles, tenés un 15% de descuento en tu próxima visita. ¡Gracias por elegirnos! 🙌` },
                ].map(opt => (
                  <div key={opt.type} style={{
                    background: "#1a1410", borderRadius: 12, padding: 12,
                    border: "1px solid #2d2218", marginBottom: 8,
                  }}>
                    <div style={{ fontSize: 12, fontWeight: "bold", color: "#f5f0e8", marginBottom: 6 }}>{opt.label}</div>
                    <div style={{ fontSize: 11, color: "#8a7a6a", marginBottom: 10, lineHeight: 1.5 }}>{opt.msg}</div>
                    <button onClick={() => sendMsg(opt.type)} style={{
                      width: "100%", background: sentMsg && msgType === opt.type ? "#064e3b" : "#065f46",
                      color: sentMsg && msgType === opt.type ? "#6ee7b7" : "#a7f3d0",
                      border: "none", borderRadius: 8, padding: "8px", fontSize: 12,
                      cursor: "pointer", fontWeight: "bold", transition: "all 0.3s",
                    }}>
                      {sentMsg && msgType === opt.type ? "✅ ¡Enviado!" : "Enviar por WhatsApp 💬"}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div style={{ fontSize: 16, fontWeight: "bold", color: "#f5f0e8", marginBottom: 4 }}>Base de Clientes</div>
                <div style={{ fontSize: 12, color: "#8a7a6a", marginBottom: 16 }}>{clients.length} clientes registrados</div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
                  {[
                    { label: "VIP", val: clients.filter(c => c.type === "VIP").length, color: "#f59e0b" },
                    { label: "Regulares", val: clients.filter(c => c.type === "Regular").length, color: "#3b82f6" },
                    { label: "Nuevos", val: clients.filter(c => c.type === "Nuevo").length, color: "#10b981" },
                  ].map(s => (
                    <div key={s.label} style={{ background: "#1a1410", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: `1px solid ${s.color}33` }}>
                      <div style={{ fontSize: 22, fontWeight: "bold", color: s.color }}>{s.val}</div>
                      <div style={{ fontSize: 10, color: "#8a7a6a" }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {clients.map(client => (
                  <div key={client.id} onClick={() => setSelectedClient(client)} style={{
                    background: "#1a1410", borderRadius: 14, padding: 14,
                    border: "1px solid #2d2218", marginBottom: 10, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 12,
                  }}>
                    <div style={{
                      width: 46, height: 46, borderRadius: 12,
                      background: "#2d1a00", display: "flex",
                      alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0,
                    }}>
                      {client.emoji}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 14, fontWeight: "bold", color: "#f5f0e8" }}>{client.name}</span>
                        <span style={{
                          fontSize: 10, background: typeColor[client.type] + "22",
                          color: typeColor[client.type], borderRadius: 10, padding: "2px 8px", fontWeight: "bold",
                        }}>{client.type}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#8a7a6a", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {client.visits} visitas · {client.lastOrder}
                      </div>
                      <div style={{ fontSize: 12, color: "#f97316", marginTop: 2, fontWeight: "bold" }}>
                        ${client.spent.toLocaleString()} gastados
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420,
        background: "#0f0e0c",
        borderTop: "1px solid #2d2218",
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        padding: "8px 0 12px",
        zIndex: 20,
      }}>
        {nav.map(n => (
          <button key={n.id} onClick={() => setScreen(n.id)} style={{
            background: "transparent", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            padding: "8px 0",
          }}>
            <span style={{ fontSize: 22 }}>{n.icon}</span>
            <span style={{
              fontSize: 11,
              color: screen === n.id ? "#f97316" : "#5a4a3a",
              fontWeight: screen === n.id ? "bold" : "normal",
              fontFamily: "Georgia, serif",
            }}>
              {n.label}
            </span>
            {screen === n.id && (
              <div style={{ width: 20, height: 2, background: "#f97316", borderRadius: 2 }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
