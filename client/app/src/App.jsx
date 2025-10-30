import { useState, useEffect } from 'react';

const API_BASE = 'http://127.0.0.1:8000/api';

// Inline CSS Styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '32px 16px',
    justifyContent: 'center',
  },
  wrapper: {
    maxWidth: '1800px',
    margin: '0 auto',
    height: '100%',
    
  },
  header: {
    marginBottom: '32px',
    textAlign: 'center',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '8px',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: '18px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  statCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  statLabel: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '8px',
  },
  statValue: {
    fontSize: '36px',
    fontWeight: 'bold',
  },
  controlsCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  controlsWrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    alignItems: 'center',
  },
  searchWrapper: {
    flex: '1 1 300px',
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    top: '12px',
    color: '#94a3b8',
  },
  searchInput: {
    width: '80%',
    padding: '12px 12px 12px 44px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s',
    backgroundColor: 'white',
  },
  select: {
    padding: '12px 16px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    outline: 'none',
    backgroundColor: 'white',
    color: '#1e293b',
  },
  button: {
    padding: '12px 20px',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.2s',
    color: 'white',
  },
  buttonPrimary: {
    background: '#3B82F6',
    boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
  },
  buttonPurple: {
    background: '#8b5cf6',
    boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
  },
  tasksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '24px',
  },
  taskCard: {
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    transition: 'all 0.3s',
  },
  taskColorBar: {
    height: '6px',
  },
  taskContent: {
    padding: '24px',
  },
  taskTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#1e293b',
  },
  taskTitleCompleted: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#94a3b8',
    textDecoration: 'line-through',
  },
  taskDescription: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '16px',
    lineHeight: '1.6',
  },
  badgeWrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '16px',
  },
  badge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  badgeLow: {
    background: '#d1fae5',
    color: '#059669',
    border: '1px solid #a7f3d0',
  },
  badgeMedium: {
    background: '#fef3c7',
    color: '#d97706',
    border: '1px solid #fde68a',
  },
  badgeHigh: {
    background: '#fee2e2',
    color: '#dc2626',
    border: '1px solid #fecaca',
  },
  badgeCategory: {
    color: 'white',
  },
  badgeDate: {
    background: '#f1f5f9',
    color: '#475569',
  },
  taskActions: {
    display: 'flex',
    gap: '8px',
  },
  actionButton: {
    padding: '10px',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontSize: '14px',
    fontWeight: '600',
  },
  completeButton: {
    flex: 1,
    background: '#d1fae5',
    color: '#059669',
  },
  reopenButton: {
    flex: 1,
    background: '#f1f5f9',
    color: '#64748b',
  },
  editButton: {
    padding: '10px 16px',
    background: '#dbeafe',
    color: '#1d4ed8',
  },
  deleteButton: {
    padding: '10px 16px',
    background: '#fee2e2',
    color: '#dc2626',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px',
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  },
  emptyText: {
    fontSize: '18px',
    color: '#64748b',
    marginBottom: '20px',
  },
  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 50,
    backdropFilter: 'blur(4px)',
  },
  modalContent: {
    background: 'white',
    borderRadius: '20px',
    maxWidth: '500px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  modalInner: {
    padding: '32px',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  modalTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1e293b',
  },
  closeButton: {
    color: '#94a3b8',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#475569',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
    marginBottom: '20px',
  },
  colorInputWrapper: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  colorInput: {
    width: '80px',
    height: '50px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    cursor: 'pointer',
  },
  colorPreview: {
    flex: 1,
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: '14px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    marginTop: '28px',
  },
  submitButton: {
    flex: 1,
    padding: '14px',
    border: 'none',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    color: 'white',
  },
  cancelButton: {
    padding: '14px 24px',
    background: '#f1f5f9',
    color: '#475569',
    border: 'none',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};

// Icon Components
const Icon = ({ path }) => (
  <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
);

const SmallIcon = ({ path }) => (
  <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
);

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    category: '',
    due_date: ''
  });

  const [categoryForm, setCategoryForm] = useState({
    name: '',
    color: '#3B82F6'
  });

  useEffect(() => {
    fetchTasks();
    fetchCategories();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_BASE}/tasks/`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/categories/`);
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) return;
    
    try {
      const url = editingTask 
        ? `${API_BASE}/tasks/${editingTask.id}/`
        : `${API_BASE}/tasks/create/`;
      
      const method = editingTask ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        fetchTasks();
        closeModal();
      }
    } catch (err) {
      console.error('Error saving task:', err);
    }
  };

  const handleCategorySubmit = async () => {
    if (!categoryForm.name.trim()) return;
    
    try {
      const res = await fetch(`${API_BASE}/categories/create/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryForm)
      });
      
      if (res.ok) {
        fetchCategories();
        setShowCategoryModal(false);
        setCategoryForm({ name: '', color: '#3B82F6' });
      }
    } catch (err) {
      console.error('Error creating category:', err);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    
    try {
      await fetch(`${API_BASE}/tasks/${id}/`, { method: 'DELETE' });
      fetchTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const toggleTaskStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await fetch(`${API_BASE}/tasks/${task.id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, status: newStatus })
      });
      fetchTasks();
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      category: task.category || '',
      due_date: task.due_date || ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      status: 'pending',
      category: '',
      due_date: ''
    });
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesCategory = filterCategory === 'all' || task.category === parseInt(filterCategory);
    
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const getPriorityBadgeStyle = (priority) => {
    if (priority === 'low') return styles.badgeLow;
    if (priority === 'high') return styles.badgeHigh;
    return styles.badgeMedium;
  };

  const getPriorityIcon = (priority) => {
    if (priority === 'high') return 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z';
    if (priority === 'low') return 'M5 13l4 4L19 7';
    return 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z';
  };

  const getCategoryColor = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat?.color || '#3B82F6';
  };

  const getCategoryName = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat?.name || 'No Category';
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    high: tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <h1 style={styles.title}>Task Manager Pro</h1>
          <p style={styles.subtitle}>Organize your work with style and efficiency</p>
        </div>

        <div style={styles.statsGrid}>
          <div style={{ ...styles.statCard, borderLeft: '4px solid #3B82F6' }}>
            <div style={styles.statLabel}>Total Tasks</div>
            <div style={{ ...styles.statValue, color: '#1e293b' }}>{stats.total}</div>
          </div>
          <div style={{ ...styles.statCard, borderLeft: '4px solid #10b981' }}>
            <div style={styles.statLabel}>Completed</div>
            <div style={{ ...styles.statValue, color: '#10b981' }}>{stats.completed}</div>
          </div>
          <div style={{ ...styles.statCard, borderLeft: '4px solid #f59e0b' }}>
            <div style={styles.statLabel}>Pending</div>
            <div style={{ ...styles.statValue, color: '#f59e0b' }}>{stats.pending}</div>
          </div>
          <div style={{ ...styles.statCard, borderLeft: '4px solid #ef4444' }}>
            <div style={styles.statLabel}>High Priority</div>
            <div style={{ ...styles.statValue, color: '#ef4444' }}>{stats.high}</div>
          </div>
        </div>

        <div style={styles.controlsCard}>
          <div style={styles.controlsWrapper}>
            <div style={styles.searchWrapper}>
              <div style={styles.searchIcon}>
                <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </div>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={styles.searchInput}
                onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={styles.select}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              style={styles.select}
            >
              <option value="all">All Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              style={styles.select}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>

            <button
              onClick={() => setShowCategoryModal(true)}
              style={{ ...styles.button, ...styles.buttonPurple }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Icon path="M12 4v16m8-8H4" />
              Category
            </button>
            
            <button
              onClick={() => setShowModal(true)}
              style={{ ...styles.button, ...styles.buttonPrimary }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Icon path="M12 4v16m8-8H4" />
              New Task
            </button>
          </div>
        </div>

        <div style={styles.tasksGrid}>
          {filteredTasks.map(task => (
            <div
              key={task.id}
              style={styles.taskCard}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)'}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'}
            >
              <div style={{ ...styles.taskColorBar, background: getCategoryColor(task.category) }} />
              
              <div style={styles.taskContent}>
                <h3 style={task.status === 'completed' ? styles.taskTitleCompleted : styles.taskTitle}>
                  {task.title}
                </h3>
                <p style={styles.taskDescription}>{task.description}</p>

                <div style={styles.badgeWrapper}>
                  <span style={{ ...styles.badge, ...getPriorityBadgeStyle(task.priority) }}>
                    <SmallIcon path={getPriorityIcon(task.priority)} />
                    {task.priority}
                  </span>
                  
                  {task.category && (
                    <span style={{ ...styles.badge, ...styles.badgeCategory, background: getCategoryColor(task.category) }}>
                      {getCategoryName(task.category)}
                    </span>
                  )}

                  {task.due_date && (
                    <span style={{ ...styles.badge, ...styles.badgeDate }}>
                      <SmallIcon path="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      {new Date(task.due_date).toLocaleDateString()}
                    </span>
                  )}
                </div>

                <div style={styles.taskActions}>
                  <button
                    onClick={() => toggleTaskStatus(task)}
                    style={{ ...styles.actionButton, ...(task.status === 'completed' ? styles.reopenButton : styles.completeButton) }}
                  >
                    {task.status === 'completed' ? 'Reopen' : 'Complete'}
                  </button>
                  
                  <button
                    onClick={() => openEditModal(task)}
                    style={{ ...styles.actionButton, ...styles.editButton }}
                  >
                    <SmallIcon path="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </button>
                  
                  <button
                    onClick={() => deleteTask(task.id)}
                    style={{ ...styles.actionButton, ...styles.deleteButton }}
                  >
                    <SmallIcon path="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>No tasks found</p>
            <button
              onClick={() => setShowModal(true)}
              style={{ ...styles.button, ...styles.buttonPrimary }}
            >
              Create your first task
            </button>
          </div>
        )}

        {showModal && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <div style={styles.modalInner}>
                <div style={styles.modalHeader}>
                  <h2 style={styles.modalTitle}>{editingTask ? 'Edit Task' : 'New Task'}</h2>
                  <button onClick={closeModal} style={styles.closeButton}>
                    <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      style={styles.input}
                      onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Description</label>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      style={styles.textarea}
                      onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                  </div>

                  <div style={styles.formRow}>
                    <div>
                      <label style={styles.label}>Priority</label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        style={styles.input}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div>
                      <label style={styles.label}>Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        style={styles.input}
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      style={styles.input}
                    >
                      <option value="">No Category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Due Date</label>
                    <input
                      type="date"
                      value={formData.due_date}
                      onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.buttonGroup}>
                    <button
                      onClick={handleSubmit}
                      style={{ ...styles.submitButton, background: '#3B82F6', boxShadow: '0 4px 12px rgba(59,130,246,0.3)' }}
                    >
                      {editingTask ? 'Update Task' : 'Create Task'}
                    </button>
                    <button
                      onClick={closeModal}
                      style={styles.cancelButton}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showCategoryModal && (
          <div style={styles.modal}>
            <div style={{ ...styles.modalContent, maxWidth: '450px' }}>
              <div style={styles.modalInner}>
                <div style={styles.modalHeader}>
                  <h2 style={styles.modalTitle}>New Category</h2>
                  <button
                    onClick={() => setShowCategoryModal(false)}
                    style={styles.closeButton}
                  >
                    <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Category Name</label>
                    <input
                      type="text"
                      value={categoryForm.name}
                      onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                      placeholder="e.g., Work, Personal, Shopping"
                      style={styles.input}
                      onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Color</label>
                    <div style={styles.colorInputWrapper}>
                      <input
                        type="color"
                        value={categoryForm.color}
                        onChange={(e) => setCategoryForm({ ...categoryForm, color: e.target.value })}
                        style={styles.colorInput}
                      />
                      <div style={{ ...styles.colorPreview, background: categoryForm.color }}>
                        {categoryForm.color}
                      </div>
                    </div>
                  </div>

                  <div style={styles.buttonGroup}>
                    <button
                      onClick={handleCategorySubmit}
                      style={{ ...styles.submitButton, background: '#8b5cf6', boxShadow: '0 4px 12px rgba(139,92,246,0.3)' }}
                    >
                      Create Category
                    </button>
                    <button
                      onClick={() => setShowCategoryModal(false)}
                      style={styles.cancelButton}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}