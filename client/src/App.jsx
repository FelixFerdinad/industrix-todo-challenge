import { useState } from 'react';
import { 
  Layout, 
  Typography, 
  Button, 
  Table, 
  Modal, 
  Form, 
  Input, 
  Select, 
  Switch, 
  Tag, 
  Popconfirm, 
  Space, 
  Card 
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined 
} from '@ant-design/icons';

import { useTodo } from './context/TodoContext.js';

const { Header, Content } = Layout;
const { Title } = Typography;
const { Option } = Select;

// 2. LANGSUNG EKSPOR KOMPONEN INI SEBAGAI APP UTAMA
export default function App() {
  // 3. USETODO DIPANGGIL DI SINI AGAR TIDAK ERROR "NEVER USED"
  const { todos, categories, loading, addTodo, updateTodo, deleteTodo } = useTodo();
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [form] = Form.useForm();

  // Membuka Modal untuk Tambah atau Edit
  const showModal = (record = null) => {
    setEditingTodo(record);
    if (record) {
      form.setFieldsValue({
        title: record.title,
        description: record.description,
        category_id: record.category_id,
        priority: record.priority,
        completed: record.completed || false,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({ completed: false, priority: 'Medium' });
    }
    setIsModalVisible(true);
  };

  // Menutup Modal
  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
    setEditingTodo(null);
  };

  // Toggle cepat untuk status checkbox Selesai/Aktif
  const handleToggleComplete = (record) => {
    updateTodo(record.id, { ...record, completed: !record.completed });
  };

  // Submit Form (Kirim ke Context)
  const onFinish = (values) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, values);
    } else {
      addTodo(values);
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingTodo(null);
  };

  // Konfigurasi Kolom Tabel Ant Design
  const columns = [
    {
      title: 'Status',
      dataIndex: 'completed',
      key: 'completed',
      width: 100,
      render: (completed, record) => (
        <Switch
          checked={completed}
          onChange={() => handleToggleComplete(record)}
          checkedChildren="Selesai"
          unCheckedChildren="Aktif"
        />
      ),
    },
    {
      title: 'Judul Todo',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <span style={{ 
          textDecoration: record.completed ? 'line-through' : 'none', 
          fontWeight: record.completed ? 'normal' : 'bold',
          color: record.completed ? '#8c8c8c' : '#000'
        }}>
          {text}
        </span>
      ),
    },
    {
      title: 'Deskripsi',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Kategori',
      dataIndex: 'category_id',
      key: 'category',
      width: 150,
      render: (categoryId) => {
        const category = (categories || []).find(c => c.id === categoryId);
        if (!category) return <Tag>Umum</Tag>;
        return <Tag color={category.color || 'blue'}>{category.name}</Tag>;
      },
    },
    {
      title: 'Prioritas',
      dataIndex: 'priority',
      key: 'priority',
      width: 120,
      render: (priority) => {
        let color = 'green';
        if (priority === 'High') color = 'red';
        if (priority === 'Medium') color = 'orange';
        return <Tag color={color}>{priority}</Tag>;
      },
    },
    {
      title: 'Aksi',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => showModal(record)}
          />
          <Popconfirm
            title="Hapus Todo ini?"
            description="Apakah kamu yakin ingin menghapus tugas ini?"
            onConfirm={() => deleteTodo(record.id)}
            okText="Ya"
            cancelText="Tidak"
          >
            <Button type="primary" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Header style={{ background: '#001529', padding: '0 20px', display: 'flex', alignItems: 'center' }}>
        <Title level={3} style={{ color: '#fff', margin: 0 }}>Industrix Todo Dashboard</Title>
      </Header>
      
      <Content style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Card
          title={<Title level={4} style={{ margin: 0 }}>Daftar Tugas Manajemen</Title>}
          extra={
            <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
              Tambah Todo
            </Button>
          }
          style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
        >
          <Table
            columns={columns}
            dataSource={todos || []} 
            rowKey="id"
            loading={loading}
            pagination={{ pageSize: 5 }}
            scroll={{ x: 768 }}
          />
        </Card>

        {/* Modal Form Tambah / Edit Todo */}
        <Modal
          title={editingTodo ? "Edit Todo" : "Tambah Todo Baru"}
          open={isModalVisible}
          onOk={() => form.submit()}
          onCancel={handleCancel}
          okText="Simpan"
          cancelText="Batal"
          destroyOnHidden // <--- GANTI destroyOnClose MENJADI INI
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
          >
            <Form.Item
              name="title"
              label="Judul Todo"
              rules={[{ required: true, message: 'Judul tugas tidak boleh kosong!' }]}
            >
              <Input placeholder="Masukkan judul tugas..." />
            </Form.Item>

            <Form.Item
              name="description"
              label="Deskripsi"
            >
              <Input.TextArea rows={3} placeholder="Masukkan deskripsi tugas..." />
            </Form.Item>

            <Form.Item
              name="category_id"
              label="Kategori"
              rules={[{ required: true, message: 'Silakan pilih kategori!' }]}
            >
              <Select placeholder="Pilih Kategori Tugas">
                {(categories || []).map((cat) => (
                  <Option key={cat.id} value={cat.id}>
                    <Tag color={cat.color}>{cat.name}</Tag>
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="priority"
              label="Prioritas"
              rules={[{ required: true, message: 'Silakan pilih tingkat prioritas!' }]}
            >
              <Select placeholder="Pilih Prioritas">
                <Option value="Low"><Tag color="green">Low</Tag></Option>
                <Option value="Medium"><Tag color="orange">Medium</Tag></Option>
                <Option value="High"><Tag color="red">High</Tag></Option>
              </Select>
            </Form.Item>

            {editingTodo && (
              <Form.Item
                name="completed"
                label="Status Penyelesaian"
                valuePropName="checked"
              >
                <Switch checkedChildren="Selesai" unCheckedChildren="Aktif" />
              </Form.Item>
            )}
          </Form>
        </Modal>
      </Content>
    </Layout>
  );
}