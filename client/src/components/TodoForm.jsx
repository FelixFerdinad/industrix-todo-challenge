import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';
import { Select, Input, Button, Form, message } from 'antd';

const TodoForm = () => {
  const [form] = Form.useForm();
  const { addTodo, categories, loading } = useContext(TodoContext);

  const onFinish = (values) => {
    // Validasi sederhana
    if (!values.title || !values.category) {
      message.error('Harap isi judul dan pilih kategori!');
      return;
    }

    // Kirim data ke function addTodo di Context
    addTodo({
      title: values.title,
      category: values.category,
      completed: false,
    });

    // Reset form setelah berhasil tambah
    form.resetFields();
    message.success('Tugas berhasil ditambahkan!');
  };

  return (
    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <Form
        form={form}
        layout="inline"
        onFinish={onFinish}
        style={{ justifyContent: 'center' }}
      >
        {/* Input Judul Todo */}
        <Form.Item name="title">
          <Input 
            placeholder="Mau ngerjain apa hari ini?" 
            style={{ width: 250 }} 
          />
        </Form.Item>

        {/* Dropdown Kategori */}
        <Form.Item name="category">
          <Select
            placeholder="Pilih Kategori"
            style={{ width: 180 }}
            loading={loading}
            // Mengambil data kategori langsung dari TodoContext
            options={categories.map(cat => ({
              value: cat.value,
              label: cat.label
            }))}
          />
        </Form.Item>

        {/* Tombol Submit */}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Tambah Tugas
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default TodoForm;