import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

const Instructions = () => {
  const [instructions, setInstructions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInstruction, setSelectedInstruction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    steps: [{ text: "", photoUrl: "" }],
  });
  const [categoryFilter, setCategoryFilter] = useState("Все");

  useEffect(() => {
    const fetchInstructions = async () => {
      const querySnapshot = await getDocs(collection(db, "instructions"));
      setInstructions(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    fetchInstructions();
  }, []);

  // Получаем уникальные категории для фильтра
  const categories = [
    "Все",
    ...Array.from(new Set(instructions.map((i) => i.category).filter(Boolean))),
  ];

  const handleAddInstruction = async () => {
    if (!formData.title || !formData.category || formData.steps.length === 0) {
      return alert("Заполните все поля!");
    }

    try {
      await addDoc(collection(db, "instructions"), formData);
      alert("Инструкция добавлена!");
      setFormData({ title: "", category: "", steps: [{ text: "", photoUrl: "" }] });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Ошибка при добавлении инструкции:", error);
    }
  };

  const handleDeleteInstruction = async (id) => {
    try {
      await deleteDoc(doc(db, "instructions", id));
      alert("Инструкция удалена!");
      setSelectedInstruction(null);
    } catch (error) {
      console.error("Ошибка при удалении инструкции:", error);
    }
  };

  const handleAddStep = () => {
    setFormData({
      ...formData,
      steps: [...formData.steps, { text: "", photoUrl: "" }],
    });
  };

  const handleUpdateStep = (index, field, value) => {
    const updatedSteps = [...formData.steps];
    updatedSteps[index][field] = value;
    setFormData({ ...formData, steps: updatedSteps });
  };

  // Фильтрация по поиску и категории
  const filteredInstructions = instructions.filter(
    (instruction) =>
      (!searchTerm ||
        (instruction.title &&
          instruction.title.toLowerCase().includes(searchTerm.toLowerCase()))) &&
      (categoryFilter === "Все" || instruction.category === categoryFilter)
  );

  return (
    <div style={styles.page}>
      <div style={styles.listContainer}>
        <h1 style={styles.title}>Инструкции</h1>
        <input
          type="text"
          placeholder="Поиск инструкций"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={styles.select}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={() => setIsModalOpen(true)} style={styles.addButton}>
          + Добавить инструкцию
        </button>
        <div style={styles.cardsList}>
          {filteredInstructions.map((instruction) => {
            const isActive = selectedInstruction?.id === instruction.id;
            return (
              <div
                key={instruction.id}
                style={{
                  ...styles.card,
                  ...(isActive ? styles.activeCard : {}),
                }}
                onClick={() => setSelectedInstruction(instruction)}
              >
                <h3 style={styles.cardTitle}>{instruction.title}</h3>
                <p style={{
                  ...styles.cardCategory,
                  ...(isActive ? styles.activeCategory : {}),
                }}>
                  {instruction.category}
                </p>
              </div>
            );
          })}
        </div>
      </div>
      <div style={styles.detailsContainer}>
        {selectedInstruction ? (
          <div style={styles.detailsCard}>
            <h2 style={styles.detailsTitle}>{selectedInstruction.title}</h2>
            <p style={styles.detailsCategory}>Категория: {selectedInstruction.category}</p>
            {Array.isArray(selectedInstruction.steps) && selectedInstruction.steps.length > 0 ? (
              selectedInstruction.steps.map((step, index) => (
                <div key={index} style={styles.stepContainer}>
                  <p style={styles.stepText}>{step.text}</p>
                  {step.photoUrl && (
                    <img
                      src={step.photoUrl}
                      alt={`Step ${index + 1}`}
                      style={styles.stepImage}
                    />
                  )}
                </div>
              ))
            ) : (
              <p>Шаги отсутствуют или не заданы.</p>
            )}
            <div style={styles.buttonContainer}>
              <button
                onClick={() => {
                  setFormData(selectedInstruction);
                  setIsModalOpen(true);
                }}
                style={styles.editButton}
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDeleteInstruction(selectedInstruction.id)}
                style={styles.deleteButton}
              >
                Удалить
              </button>
            </div>
          </div>
        ) : (
          <div style={styles.placeholder}>
            <h2>Выберите инструкцию или добавьте новую</h2>
          </div>
        )}
      </div>
      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Добавить инструкцию</h2>
            <input
              type="text"
              placeholder="Название инструкции"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Категория (например, двигатель)"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              style={styles.input}
            />
            <h3 style={{ margin: "10px 0 4px 0" }}>Шаги:</h3>
            {Array.isArray(formData.steps) ? (
              formData.steps.map((step, index) => (
                <div key={index} style={styles.stepInputContainer}>
                  <textarea
                    placeholder={`Шаг ${index + 1}`}
                    value={step.text}
                    onChange={(e) => handleUpdateStep(index, "text", e.target.value)}
                    style={styles.textarea}
                  />
                  <input
                    type="text"
                    placeholder="Ссылка на фото (опционально)"
                    value={step.photoUrl}
                    onChange={(e) => handleUpdateStep(index, "photoUrl", e.target.value)}
                    style={styles.input}
                  />
                </div>
              ))
            ) : (
              <p>Шаги отсутствуют. Добавьте новый шаг.</p>
            )}
            <button onClick={handleAddStep} style={styles.addStepButton}>
              + Добавить шаг
            </button>
            <div style={styles.modalActions}>
              <button onClick={handleAddInstruction} style={styles.saveButton}>
                Сохранить
              </button>
              <button onClick={() => setIsModalOpen(false)} style={styles.cancelButton}>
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
  filterRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "12px", // уменьшено
    width: "100%",
    alignItems: "center",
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
    marginBottom: "10px", // добавлено
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    fontSize: "16px",
    background: "#fff",
    minWidth: "120px",
    height: "44px",
    marginBottom: "10px", // добавлено
  },
  addButton: {
    background: "linear-gradient(90deg, #fbbf24 0%, #f59e42 100%)", // ярко-жёлтый/оранжевый градиент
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
  },
  activeCard: {
    background: "linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)",
    color: "#fff",
    boxShadow: "0 4px 16px rgba(59,130,246,0.18)",
  },
  cardTitle: {
    fontSize: "17px",
    fontWeight: "700",
    margin: "0 0 4px 0",
    color: "inherit",
  },
  cardCategory: {
    fontSize: "14px",
    color: "#6366f1",
    margin: 0,
    transition: "color 0.2s",
  },
  activeCategory: {
    color: "#fff",
  },
  detailsContainer: {
    flex: 1,
    padding: "40px 0 40px 32px", // увеличен отступ слева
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
    minWidth: "500px", // увеличено!
    maxWidth: "900px", // увеличено!
    width: "100%",
    marginBottom: "24px",
  },
  detailsTitle: {
    fontSize: "1.3rem",
    fontWeight: 700,
    color: "#3730a3",
    marginBottom: "10px",
  },
  detailsCategory: {
    fontSize: "15px",
    color: "#6366f1",
    marginBottom: "16px",
    fontWeight: 500,
  },
  stepContainer: {
    marginBottom: "14px",
    background: "#f3f4f6",
    borderRadius: "8px",
    padding: "10px",
  },
  stepText: {
    fontSize: "15px",
    color: "#374151",
    marginBottom: "6px",
  },
  stepImage: {
    maxWidth: "120px",
    borderRadius: "8px",
    marginTop: "6px",
    boxShadow: "0 2px 8px rgba(59,130,246,0.08)",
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
    maxWidth: "420px",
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
  stepInputContainer: {
    marginBottom: "10px",
  },
  addStepButton: {
    padding: "8px 16px",
    background: "linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "15px",
    cursor: "pointer",
    marginBottom: "8px",
    transition: "background 0.2s",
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
    fontWeight: "600",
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
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
};

export default Instructions;