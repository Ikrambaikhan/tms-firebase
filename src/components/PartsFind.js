import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

const PartsFind = () => {
  const [parts, setParts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    photoUrl: "",
    price: "",
  });

  useEffect(() => {
    const fetchParts = async () => {
      const querySnapshot = await getDocs(collection(db, "parts"));
      setParts(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchParts();
  }, []);

  const handleAddPart = async () => {
    if (!formData.name || !formData.number || !formData.price) {
      return alert("Заполните все поля!");
    }
    try {
      await addDoc(collection(db, "parts"), formData);
      alert("Запчасть добавлена!");
      setFormData({ name: "", number: "", photoUrl: "", price: "" });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Ошибка при добавлении запчасти:", error);
    }
  };

  const handleEditPart = async () => {
    if (!formData.name || !formData.number || !formData.price) {
      return alert("Заполните все поля!");
    }
    try {
      await updateDoc(doc(db, "parts", editingPart.id), formData);
      alert("Запчасть обновлена!");
      setEditingPart(null);
      setFormData({ name: "", number: "", photoUrl: "", price: "" });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Ошибка при редактировании запчасти:", error);
    }
  };

  const handleDeletePart = async (id) => {
    try {
      await deleteDoc(doc(db, "parts", id));
      alert("Запчасть удалена!");
    } catch (error) {
      console.error("Ошибка при удалении запчасти:", error);
    }
  };

  const filteredParts = parts.filter(
    (part) =>
      (part.name && part.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (part.number && part.number.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div style={styles.page}>
      <div style={styles.listContainer}>
        <h1 style={styles.title}>Запчасти</h1>
        <input
          type="text"
          placeholder="Поиск по названию или номеру"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <button
          onClick={() => {
            setEditingPart(null);
            setFormData({ name: "", number: "", photoUrl: "", price: "" });
            setIsModalOpen(true);
          }}
          style={styles.addButton}
        >
          + Добавить запчасть
        </button>
        <div style={styles.cardsList}>
          {filteredParts.map((part) => {
            const isActive = editingPart?.id === part.id;
            return (
              <div
                key={part.id}
                style={{
                  ...styles.card,
                  ...(isActive ? styles.activeCard : {}),
                }}
                onClick={() => {
                  setEditingPart(part);
                  setFormData(part);
                }}
              >
                <div style={styles.cardHeader}>
                  <img
                    src={part.photoUrl || "https://via.placeholder.com/120x120?text=Фото"}
                    alt={part.name}
                    style={styles.partImage}
                  />
                  <div>
                    <h3 style={styles.partName}>{part.name}</h3>
                    <p style={styles.partNumber}>Номер: {part.number}</p>
                  </div>
                </div>
                <p style={styles.partPrice}>Цена: {part.price} ₽</p>
              </div>
            );
          })}
        </div>
      </div>
      <div style={styles.detailsContainer}>
        {editingPart ? (
          <div style={styles.detailsCard}>
            <div style={styles.cardHeader}>
              <img
                src={editingPart.photoUrl || "https://via.placeholder.com/120x120?text=Фото"}
                alt={editingPart.name}
                style={styles.partImage}
              />
              <div>
                <h2 style={styles.detailsTitle}>{editingPart.name}</h2>
                <p style={styles.detailsNumber}>Номер: {editingPart.number}</p>
              </div>
            </div>
            <p style={styles.detailsPrice}>Цена: {editingPart.price} ₽</p>
            <div style={styles.buttonContainer}>
              <button
                onClick={() => setIsModalOpen(true)}
                style={styles.editButton}
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDeletePart(editingPart.id)}
                style={styles.deleteButton}
              >
                Удалить
              </button>
            </div>
          </div>
        ) : (
          <div style={styles.placeholder}>
            <h2>Выберите запчасть или добавьте новую</h2>
          </div>
        )}
      </div>
      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>{editingPart ? "Редактировать запчасть" : "Добавить запчасть"}</h2>
            <input
              type="text"
              placeholder="Название запчасти"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Номер запчасти"
              value={formData.number}
              onChange={(e) => setFormData({ ...formData, number: e.target.value })}
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Ссылка на фото"
              value={formData.photoUrl}
              onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Примерная цена"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              style={styles.input}
            />
            <div style={styles.modalActions}>
              <button
                onClick={editingPart ? handleEditPart : handleAddPart}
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
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(120deg, #f8fafc 0%, #e0e7ff 100%)",
    fontFamily: "Arial, sans-serif",
  },
  listContainer: {
    width: "340px",
    padding: "40px 32px 40px 32px",
    background: "linear-gradient(120deg, #f3f4f6 0%, #e0e7ff 100%)",
    boxShadow: "0 0 32px 0 rgba(59,130,246,0.08)",
    borderRadius: "0 24px 24px 0",
    margin: "24px 0",
    minHeight: "calc(100vh - 48px)",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    marginRight: "32px",
  },
  title: {
    fontWeight: 700,
    fontSize: "2rem",
    color: "#3730a3",
    marginBottom: "28px",
    letterSpacing: "1px",
  },
  searchInput: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    fontSize: "16px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(59,130,246,0.04)",
    height: "44px",
    marginBottom: "10px",
  },
  addButton: {
    background: "linear-gradient(90deg, #fbbf24 0%, #f59e42 100%)",
    color: "#fff",
    padding: "0 18px",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    border: "none",
    boxShadow: "0 2px 8px rgba(251,191,36,0.12)",
    transition: "background 0.2s",
    height: "44px",
    display: "flex",
    alignItems: "center",
    marginBottom: "18px",
    width: "100%",
    justifyContent: "center",
  },
  cardsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
    marginBottom: "24px",
  },
  card: {
    padding: "16px 20px",
    borderRadius: "12px",
    background: "rgba(99,102,241,0.08)",
    boxShadow: "0 2px 8px rgba(59,130,246,0.04)",
    cursor: "pointer",
    transition: "background 0.2s, box-shadow 0.2s",
    marginBottom: "0",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  activeCard: {
    background: "linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)",
    color: "#fff",
    boxShadow: "0 4px 16px rgba(59,130,246,0.18)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },
  partImage: {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "12px",
    background: "#f3f4f6",
    border: "1px solid #e5e7eb",
  },
  partName: {
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "inherit",
    margin: "0 0 6px 0",
  },
  partNumber: {
    fontSize: "15px",
    color: "#6366f1",
    margin: "0 0 4px 0",
    fontWeight: 500,
  },
  partPrice: {
    fontSize: "16px",
    color: "#374151",
    margin: "0 0 8px 0",
    fontWeight: 600,
  },
  detailsContainer: {
    flex: 1,
    padding: "40px 0 40px 32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    background: "linear-gradient(120deg, #f3f4f6 0%, #e0e7ff 100%)",
    boxShadow: "0 0 32px 0 rgba(59,130,246,0.08)",
    borderRadius: "0 24px 24px 0",
    margin: "24px 0",
    minHeight: "calc(100vh - 48px)",
    zIndex: 1,
  },
  detailsCard: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 6px 24px rgba(59,130,246,0.08)",
    padding: "28px",
    minWidth: "500px",
    maxWidth: "900px",
    width: "100%",
    marginBottom: "24px",
  },
  detailsTitle: {
    fontSize: "1.3rem",
    fontWeight: 700,
    color: "#3730a3",
    marginBottom: "10px",
  },
  detailsNumber: {
    fontSize: "15px",
    color: "#6366f1",
    marginBottom: "8px",
    fontWeight: 500,
  },
  detailsPrice: {
    fontSize: "16px",
    color: "#374151",
    marginBottom: "16px",
    fontWeight: 600,
  },
  buttonContainer: {
    display: "flex",
    gap: "10px",
    marginTop: "18px",
  },
  editButton: {
    padding: "10px 18px",
    background: "#fbbf24",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  deleteButton: {
    padding: "10px 18px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  placeholder: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 6px 24px rgba(59,130,246,0.08)",
    padding: "28px",
    minWidth: "340px",
    maxWidth: "600px",
    width: "100%",
    color: "#6366f1",
    textAlign: "center",
    fontWeight: "500",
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

export default PartsFind;