import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

const Shops = () => {
  const [shops, setShops] = useState([]);
  const [shopType, setShopType] = useState("good");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingShop, setEditingShop] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    description: "",
    type: "good",
  });

  useEffect(() => {
    const fetchShops = async () => {
      const goodShopsSnapshot = await getDocs(collection(db, "goodShops"));
      const blackListShopsSnapshot = await getDocs(collection(db, "blackListShops"));
      const goodShops = goodShopsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data(), type: "good" }));
      const blackListShops = blackListShopsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data(), type: "black" }));
      setShops([...goodShops, ...blackListShops]);
    };
    fetchShops();
  }, []);

  const handleAddShop = async () => {
    if (!formData.name || !formData.address || !formData.description) {
      return alert("Заполните все поля!");
    }
    const targetCollection = formData.type === "black" ? "blackListShops" : "goodShops";
    try {
      await addDoc(collection(db, targetCollection), formData);
      alert("Магазин добавлен!");
      setFormData({ name: "", address: "", description: "", type: "good" });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Ошибка при добавлении магазина:", error);
    }
  };

  const handleEditShop = async () => {
    if (!formData.name || !formData.address || !formData.description) {
      return alert("Заполните все поля!");
    }
    const targetCollection = formData.type === "black" ? "blackListShops" : "goodShops";
    try {
      await updateDoc(doc(db, targetCollection, editingShop.id), formData);
      alert("Магазин обновлён!");
      setEditingShop(null);
      setFormData({ name: "", address: "", description: "", type: "good" });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Ошибка при редактировании магазина:", error);
    }
  };

  const handleDeleteShop = async (id, type) => {
    const targetCollection = type === "good" ? "goodShops" : "blackListShops";
    try {
      await deleteDoc(doc(db, targetCollection, id));
      alert("Магазин удалён!");
    } catch (error) {
      console.error("Ошибка при удалении магазина:", error);
    }
  };

  const filteredShops = shops.filter(
    (shop) =>
      shop.type === shopType &&
      ((shop.name && shop.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (shop.address && shop.address.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Магазины</h1>
      <div style={styles.header}>
        <input
          type="text"
          placeholder="Поиск по названию или адресу"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <select value={shopType} onChange={(e) => setShopType(e.target.value)} style={styles.select}>
          <option value="good">Хорошие магазины</option>
          <option value="black">Плохие магазины</option>
        </select>
        <button
          onClick={() => {
            setEditingShop(null);
            setFormData({ name: "", address: "", description: "", type: shopType });
            setIsModalOpen(true);
          }}
          style={styles.addButton}
        >
          + Добавить магазин
        </button>
      </div>
      <div style={styles.grid}>
        {filteredShops.map((shop) => (
          <div key={shop.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={shop.type === "good" ? styles.goodBadge : styles.badBadge}>
                {shop.type === "good" ? "Хороший" : "Плохой"}
              </span>
              <h3 style={styles.shopName}>{shop.name}</h3>
            </div>
            <p style={styles.shopAddress}>{shop.address}</p>
            <p style={styles.shopDescription}>{shop.description}</p>
            <div style={styles.cardActions}>
              <button
                onClick={() => {
                  setEditingShop(shop);
                  setFormData(shop);
                  setIsModalOpen(true);
                }}
                style={styles.editButton}
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDeleteShop(shop.id, shop.type)}
                style={styles.deleteButton}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>{editingShop ? "Редактировать магазин" : "Добавить магазин"}</h2>
            <input
              type="text"
              placeholder="Название магазина"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Адрес магазина"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              style={styles.input}
            />
            <textarea
              placeholder="Описание магазина"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={styles.textarea}
            />
            <select
              value={formData.type || "good"}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              style={styles.input}
            >
              <option value="good">Хороший магазин</option>
              <option value="black">Плохой магазин</option>
            </select>
            <div style={styles.modalActions}>
              <button
                onClick={editingShop ? handleEditShop : handleAddShop}
                style={styles.saveButton}
              >
                Сохранить
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                style={styles.cancelButton}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #f8fafc 0%, #e0e7ff 100%)",
    padding: "40px 0",
  },
  title: {
    textAlign: "center",
    fontWeight: 700,
    fontSize: "2.2rem",
    marginBottom: "30px",
    color: "#3730a3",
    letterSpacing: "1px",
  },
  header: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    marginBottom: "32px",
    flexWrap: "wrap",
  },
  searchInput: {
    flex: "2",
    minWidth: "220px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    fontSize: "16px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(59,130,246,0.04)",
    transition: "border 0.2s",
  },
  select: {
    flex: "1",
    minWidth: "160px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    fontSize: "16px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(59,130,246,0.04)",
  },
  addButton: {
    padding: "12px 24px",
    background: "linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(59,130,246,0.08)",
    transition: "background 0.2s",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "28px",
    padding: "0 40px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 6px 24px rgba(59,130,246,0.08)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    transition: "transform 0.15s",
    position: "relative",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  goodBadge: {
    background: "#a7f3d0",
    color: "#065f46",
    borderRadius: "6px",
    padding: "4px 10px",
    fontWeight: 600,
    fontSize: "13px",
    letterSpacing: "0.5px",
  },
  badBadge: {
    background: "#fee2e2",
    color: "#991b1b",
    borderRadius: "6px",
    padding: "4px 10px",
    fontWeight: 600,
    fontSize: "13px",
    letterSpacing: "0.5px",
  },
  shopName: {
    fontSize: "1.2rem",
    fontWeight: 700,
    color: "#3730a3",
    margin: 0,
  },
  shopAddress: {
    fontSize: "15px",
    color: "#6366f1",
    margin: "0 0 4px 0",
    fontWeight: 500,
  },
  shopDescription: {
    fontSize: "15px",
    color: "#374151",
    margin: "0 0 8px 0",
  },
  cardActions: {
    display: "flex",
    gap: "10px",
    marginTop: "8px",
  },
  editButton: {
    padding: "8px 16px",
    background: "#fbbf24",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s",
  },
  deleteButton: {
    padding: "8px 16px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s",
  },
  modalOverlay: {
    position: "fixed",
    top: 0, left: 0, width: "100vw", height: "100vh",
    background: "rgba(59,130,246,0.10)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 8px 32px rgba(59,130,246,0.18)",
    padding: "32px 28px",
    width: "100%",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  modalTitle: {
    fontWeight: 700,
    fontSize: "1.3rem",
    color: "#3730a3",
    marginBottom: "10px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    fontSize: "16px",
    background: "#f3f4f6",
    marginBottom: "8px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    fontSize: "16px",
    background: "#f3f4f6",
    minHeight: "70px",
    marginBottom: "8px",
    boxSizing: "border-box",
    resize: "vertical",
  },
  modalActions: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginTop: "10px",
  },
  saveButton: {
    padding: "10px 22px",
    background: "linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  cancelButton: {
    padding: "10px 22px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
};

export default Shops;