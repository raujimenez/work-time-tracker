import React, { useState, useEffect } from 'react';

import {Layout, Row, Col, Table} from 'antd';
import handleGetTasks from '../../handlers/handleGetTasks.js';

// mysql2 returns BIT columns as Buffers, serialized as {type: 'Buffer', data: [n]}.
const renderBit = (v) => {
  if (v === null || v === undefined) return '';
  const on = v && v.data ? v.data[0] === 1 : Boolean(v);
  return on ? 'Yes' : 'No';
};

const columns = [
  { title: 'Title', dataIndex: 'TITLE', key: 'TITLE' },
  { title: 'Description', dataIndex: 'DESCRIPTION', key: 'DESCRIPTION' },
  { title: 'PR submitted', dataIndex: 'PR_SUBMITTED', key: 'PR_SUBMITTED', render: renderBit },
  { title: 'PR reviewed', dataIndex: 'PR_REVIEWED', key: 'PR_REVIEWED', render: renderBit },
];

const ManageTask = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    handleGetTasks().then((tasks) => {
      if (active) {
        setData(tasks);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  return (
    <Layout.Content>
      <Row>
        <Col span={24}>
          <Table rowKey="ID" columns={columns} dataSource={data} loading={loading} />
        </Col>
      </Row>
    </Layout.Content>
  )
}

export default ManageTask;
